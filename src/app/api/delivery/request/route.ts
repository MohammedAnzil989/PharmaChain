// app/api/delivery/requests/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { Role } from "@prisma/client";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();

  if (!session || session.user.role !== "DELIVERYMAN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Get available delivery requests
    const requests = await prisma.deliveryRequest.findMany({
      where: {
        order: {
          status: "READY_FOR_PICKUP",
          deliverymanId: null,
        },
      },
      include: {
        order: {
          include: {
            customer: true,
            pharmacy: true,
            items: {
              include: {
                menuItem: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    return NextResponse.json(requests);
  } catch (error) {
    console.error("Error fetching delivery requests:", error);
    return NextResponse.json(
      { error: "Failed to fetch delivery requests" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const session = await auth();

  if (!session || session.user.role !== "DELIVERYMAN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { requestId } = await req.json();

    // Get delivery person
    const deliveryman = await prisma.deliveryman.findUnique({
      where: { userId: session.user.id },
    });

    if (!deliveryman) {
      return NextResponse.json(
        { error: "Delivery person not found" },
        { status: 404 }
      );
    }

    // Process request acceptance in transaction
    const [updatedOrder] = await prisma.$transaction([
      prisma.order.update({
        where: {
          id: requestId, // Using requestId as orderId (1:1 relationship)
        },
        data: {
          status: "IN_TRANSIT",
          deliverymanId: deliveryman.id,
        },
      }),
      prisma.deliveryRequest.delete({
        where: {
          orderId: requestId,
        },
      }),
      prisma.verificationLog.create({
        data: {
          orderId: requestId,
          verifiedBy: Role.DELIVERYMAN,
          isVerified: true,
          notes: "Delivery person accepted the request",
        },
      }),
    ]);

    return NextResponse.json(updatedOrder);
  } catch (error) {
    console.error("Error accepting delivery request:", error);
    return NextResponse.json(
      { error: "Failed to accept delivery request" },
      { status: 500 }
    );
  }
}
