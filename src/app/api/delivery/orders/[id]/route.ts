// app/api/delivery/orders/[id]/route.ts
import { NextResponse } from "next/server";

import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { Role } from "@prisma/client";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();

  if (!session || session.user.role !== "DELIVERYMAN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const order = await prisma.order.findFirst({
      where: {
        id: params.id,
        deliveryman: {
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

  if (!session || session.user.role !== "DELIVERYMAN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { status } = await req.json();

    if (!status || !["IN_TRANSIT", "DELIVERED"].includes(status)) {
      return NextResponse.json(
        { error: "Invalid status for delivery person" },
        { status: 400 }
      );
    }

    const order = await prisma.order.findFirst({
      where: {
        id: params.id,
        deliveryman: {
          userId: session.user.id,
        },
      },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const updatedOrder = await prisma.order.update({
      where: { id: params.id },
      data: { status },
    });

    // Create verification log
    await prisma.verificationLog.create({
      data: {
        orderId: params.id,
        verifiedBy: Role.DELIVERYMAN,
        isVerified: status === "DELIVERED",
        notes: `Order marked as ${status} by delivery person`,
      },
    });

    return NextResponse.json(updatedOrder);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update order status" },
      { status: 500 }
    );
  }
}
