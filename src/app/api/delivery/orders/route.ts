// app/api/delivery/orders/route.ts
import { NextResponse } from "next/server";

import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();

  if (!session || session.user.role !== "DELIVERYMAN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Get orders assigned to this delivery person
    const orders = await prisma.order.findMany({
      where: {
        deliveryman: {
          userId: session.user.id,
        },
        status: {
          in: ["READY_FOR_PICKUP", "IN_TRANSIT"],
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
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch delivery orders" },
      { status: 500 }
    );
  }
}
