// app/api/hotels/route.ts
import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const pharmacies = await prisma.pharmacy.findMany({
      include: {
        menuItem: true
      }
    })

    return NextResponse.json(pharmacies)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch pharmacies' },
      { status: 500 }
    )
  }
}