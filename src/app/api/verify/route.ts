// app/api/verify/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const { orderId, verificationCode } = await req.json();

    if (!orderId || !verificationCode || verificationCode.length !== 8) {
      return NextResponse.json(
        { error: "Invalid request parameters", isValid: false },
        { status: 400 }
      );
    }

    // Get the order with all necessary relations
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: {
          include: {
            menuItem: true
          }
        }
      },
    });

    if (!order) {
      return NextResponse.json(
        { error: "Order not found", isValid: false },
        { status: 404 }
      );
    }

    if (!order.receiptHash) {
      return NextResponse.json(
        { error: "No receipt hash found for this order", isValid: false },
        { status: 400 }
      );
    }

    // Recreate the hash to verify
    const expectedHash = crypto
      .createHash("sha256")
      .update(
        JSON.stringify({
          orderId: order.id,
          customerId: order.customerId,
          pharmacyId: order.pharmacyId,
          items: order.items.map((item) => ({
            menuItemId: item.menuItemId,
            name: item.menuItem.name,
            quantity: item.quantity,
            price: item.price,
          })),
          totalAmount: order.totalAmount,
          createdAt: order.createdAt.toISOString(),
        })
      )
      .digest("hex");

    const isValid = verificationCode === order.receiptHash.substring(0, 8);

    // Log the verification attempt
    const verificationLog = await prisma.verificationLog.create({
      data: {
        orderId,
        verifiedBy: "PHARMACY",
        isVerified: isValid,
        notes: isValid 
          ? "Verification successful" 
          : `Verification failed. Expected: ${order.receiptHash.substring(0, 8)}, Received: ${verificationCode}`,
        verificationCode,
      },
    });

    return NextResponse.json({
      isValid,
      verificationId: verificationLog.id,
      debug: isValid ? undefined : {
        storedCode: order.receiptHash.substring(0, 8),
        providedCode: verificationCode,
      },
    });
  } catch (error) {
    console.error("Verification error:", error);
    return NextResponse.json(
      { error: "Internal server error", isValid: false },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const orderId = searchParams.get('orderId');
    const verificationId = searchParams.get('verificationId');

    if (!orderId && !verificationId) {
      return NextResponse.json(
        { error: "Either orderId or verificationId must be provided" },
        { status: 400 }
      );
    }

    if (orderId) {
      // Get verification status by order ID
      const order = await prisma.order.findUnique({
        where: { id: orderId },
        select: {
          id: true,
          receiptHash: true,
          verificationLogs: {
            
            take: 1,
            select: {
              id: true,
              isVerified: true,
              // createdAt: true,
              verifiedBy: true
            }
          }
        }
      });

      if (!order) {
        return NextResponse.json(
          { error: "Order not found" },
          { status: 404 }
        );
      }

    return NextResponse.json({
  orderId: order.id,
  hasReceipt: !!order.receiptHash,
  storedCode: order.receiptHash ? order.receiptHash.substring(0, 8) : null, // 👈 add this
  lastVerification: order.verificationLogs[0] || null
});
    } else {
      // Get verification details by verification ID
      const verification = await prisma.verificationLog.findUnique({
        where: { id: verificationId as string },
        include: {
          order: {
            select: {
              id: true,
              pharmacyId: true,
              customerId: true,
              totalAmount: true
            }
          }
        }
      });

      if (!verification) {
        return NextResponse.json(
          { error: "Verification record not found" },
          { status: 404 }
        );
      }

      return NextResponse.json({
        verification,
        orderDetails: verification.order
      });
    }
  } catch (error) {
    console.error("GET verification error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}




