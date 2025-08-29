/* eslint-disable @typescript-eslint/no-unused-vars */
// app/api/customer/orders/[id]/route.ts
import { NextResponse } from "next/server";

import prisma from "@/lib/prisma";
import { Role } from "@prisma/client";
import { auth } from "@/lib/auth";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();

  if (!session || session.user.role !== "CUSTOMER") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Verify the order belongs to the customer
    const customer = await prisma.customer.findUnique({
      where: { userId: session.user.id },
    });

    if (!customer) {
      return NextResponse.json(
        { error: "Customer not found" },
        { status: 404 }
      );
    }

    const order = await prisma.order.findFirst({
      where: {
        id: params.id,
        customerId: customer.id,
      },
      include: {
        customer: true,
        pharmacy: true,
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

  if (!session || session.user.role !== "CUSTOMER") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Verify the order belongs to the customer
    const customer = await prisma.customer.findUnique({
      where: { userId: session.user.id },
    });

    if (!customer) {
      return NextResponse.json(
        { error: "Customer not found" },
        { status: 404 }
      );
    }

    const { status } = await req.json();

    // Only allow customers to cancel orders
    if (status !== "CANCELLED") {
      return NextResponse.json(
        { error: "Customers can only cancel orders" },
        { status: 403 }
      );
    }

    const order = await prisma.order.update({
      where: {
        id: params.id,
        customerId: customer.id,
        status: "PLACED", // Only allow cancellation if order is still PLACED
      },
      data: {
        status,
      },
    });

    // Create verification log
    await prisma.verificationLog.create({
      data: {
        orderId: params.id,
        verifiedBy: Role.CUSTOMER,
        isVerified: false,
        notes: "Order cancelled by customer",
      },
    });

    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update order status" },
      { status: 500 }
    );
  }
}
