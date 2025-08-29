/* eslint-disable @typescript-eslint/no-unused-vars */
// app/api/hotel/orders/route.ts
import { NextResponse } from 'next/server'

import prisma from '@/lib/prisma'
import { auth } from '@/lib/auth'


export async function GET() {
  const session = await auth()
  
  if (!session || session.user.role !== 'HOTEL') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const hotel = await prisma.hotel.findUnique({
      where: { userId: session.user.id },
      include: {
        order: {
          include: {
            customer: true,
            items: {
              include: {
                menuItem: true
              }
            },
            deliveryman: true
          },
          orderBy: {
            createdAt: 'desc'
          }
        }
      }
    })

    if (!hotel) {
      return NextResponse.json({ error: 'Hotel not found' }, { status: 404 })
    }

    return NextResponse.json(hotel.order)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}