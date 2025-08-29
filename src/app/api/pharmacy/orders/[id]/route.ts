/* eslint-disable @typescript-eslint/no-unused-vars */
// app/api/hotel/orders/[id]/route.ts
import { NextResponse } from "next/server";

import prisma from "@/lib/prisma";
import { Role, OrderStatus } from "@prisma/client";
import { generateReceiptPdf } from "@/lib/receiptGenerator";
import { uploadToS3 } from "@/lib/s3";
import crypto from "crypto";
import { auth } from "@/lib/auth";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();

  // if (!session || session.user.role !== "HOTEL") {
  //   return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  // }

  try {
    const order = await prisma.order.findUnique({
      where: { id: params.id },
      include: {
        customer: true,
        items: {
          include: {
            menuItem: true,
          },
        },
        deliveryman: true,
        verificationLogs: true,
      },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch order details" },
      { status: 500 }
    );
  }
}
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  console.log("Session:", session);

  // Enhanced authentication check
  if (!session?.user || session.user.role !== "PHARMACY") {
    return NextResponse.json(
      { error: "Unauthorized: Pharmacy staff access required" },
      { status: 401 }
    );
  }

  try {
    // Validate request body with stricter typing
    const { status, verificationCode } = await req.json();

    if (!status || !Object.values(OrderStatus).includes(status)) {
      return NextResponse.json(
        { error: "Invalid status provided" },
        { status: 400 }
      );
    }

    // Get order with additional verification checks
    const order = await prisma.order.findUnique({
      where: {
        id: params.id,
        pharmacy: {
          userId: session.user.id,
        },
      },
      include: {
        customer: true,
        pharmacy: true,
        items: {
          include: {
            menuItem: true,
          },
        },
      },
    });

    if (!order) {
      return NextResponse.json(
        { error: "Order not found or access denied" },
        { status: 404 }
      );
    }

    // Validate status transitions

    // Handle ACCEPTED status (generate receipt and hash)
    // In your PUT handler, modify the ACCEPTED status section:

    if (status === OrderStatus.ACCEPTED) {
      try {
        // 1. FIRST generate the receipt hash
        const receiptHash = crypto
          .createHash("sha256")
          .update(
            JSON.stringify({
      // Always include these exact fields in the same order:
      orderId: order.id,
      customerId: order.customerId,
      pharmacyId: order.pharmacyId,
      items: order.items
        .map((item) => ({
          menuItemId: item.menuItemId,
          quantity: item.quantity,
          price: item.price,
        }))
        .sort((a, b) => a.menuItemId.localeCompare(b.menuItemId)), // Sort items consistently
      totalAmount: order.totalAmount,
      timestamp: order.createdAt.toISOString() // Use original timestamp
    })
          )
          .digest("hex");

        // 2. Create an order object WITH the hash to use for PDF generation
        const orderWithHash = {
          ...order,
          receiptHash, // Add the hash to the order data
        };

        // 3. NOW generate the PDF with the hash included
        const pdfBuffer = await generateReceiptPdf(orderWithHash);

        // 4. Upload to S3 and update database
        const s3Key = `receipts/${order.id}-${Date.now()}.pdf`;
        const receiptUrl = await uploadToS3(
          s3Key,
          pdfBuffer,
          "application/pdf"
        );

        // 5. Update order and create verification log
        const [updatedOrder] = await prisma.$transaction([
          prisma.order.update({
            where: { id: params.id },
            data: {
              status,
              receiptUrl,
              receiptKey: s3Key,
              receiptHash, // This now exists
              updatedAt: new Date(),
            },
          }),
          prisma.verificationLog.create({
            data: {
              orderId: params.id,
              verifiedBy: "PHARMACY",
              isVerified: true,
              verificationCode: receiptHash.substring(0, 8),
              notes: "Order accepted and receipt generated",
            },
          }),
        ]);

        return NextResponse.json(updatedOrder);
      } catch (error) {
        console.error("Acceptance Error:", error);
        return NextResponse.json(
          { error: "Failed to accept order and generate receipt" },
          { status: 500 }
        );
      }
    }
    // Handle READY_FOR_PICKUP status with verification
    if (status === OrderStatus.READY_FOR_PICKUP) {
      // Verify the order is being prepared
      if (order.status !== OrderStatus.PREPARING) {
        return NextResponse.json(
          {
            error: "Order must be in PREPARING status before ready for pickup",
          },
          { status: 400 }
        );
      }

      // Check for existing delivery request
      const existingRequest = await prisma.deliveryRequest.findFirst({
        where: { orderId: params.id },
      });

      if (existingRequest) {
        return NextResponse.json(
          { error: "Delivery request already exists for this order" },
          { status: 400 }
        );
      }

      // Create delivery request and update status in transaction
      const [updatedOrder, newRequest] = await prisma.$transaction([
        prisma.order.update({
          where: { id: params.id },
          data: {
            status,
            updatedAt: new Date(), // Track when order was ready
          },
        }),
        prisma.deliveryRequest.create({
          data: {
            orderId: params.id,
          },
        }),
        prisma.verificationLog.create({
          data: {
            orderId: params.id,
            verifiedBy: "PHARMACY",
            isVerified: true,
            notes: `Order marked ready for pickup at ${new Date().toISOString()}`,
          },
        }),
      ]);

      return NextResponse.json(updatedOrder);
    }

    // Handle other status updates
    const updatedOrder = await prisma.order.update({
      where: { id: params.id },
      data: { status },
    });

    // Create verification log for important status changes
    if ([OrderStatus.CANCELLED, OrderStatus.DELIVERED].includes(status)) {
      await prisma.verificationLog.create({
        data: {
          orderId: params.id,
          verifiedBy: "PHARMACY",
          isVerified: status === OrderStatus.DELIVERED,
          notes: `Order status changed to ${status}`,
          ...(status === OrderStatus.CANCELLED && {
            verificationCode: crypto.randomBytes(4).toString("hex"),
          }),
        },
      });
    }

    return NextResponse.json(updatedOrder);
  } catch (error) {
    console.error("Order Update Error:", error);
    return NextResponse.json(
      { error: "Failed to update order status" },
      { status: 500 }
    );
  }
}
