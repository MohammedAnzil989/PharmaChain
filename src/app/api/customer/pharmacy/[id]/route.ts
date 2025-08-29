// app/api/hotels/[id]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const pharmacy = await prisma.pharmacy.findUnique({
      where: { id: params.id },
      include: {
        menuItem: true,
        user: {
          select: {
            walletAddress: true,
          },
        },
      },
    });

    if (!pharmacy) {
      return NextResponse.json(
        { error: "Pharmacy not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ...pharmacy,
      walletAddress: pharmacy.user.walletAddress,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch pharmacy" },
      { status: 500 }
    );
  }
}
