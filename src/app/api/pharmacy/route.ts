/* eslint-disable @typescript-eslint/no-unused-vars */
// app/api/hotel/route.ts
import { NextResponse } from 'next/server'

import prisma from '@/lib/prisma'
import { auth } from '@/lib/auth'


export async function GET() {
  const session = await auth()
  
  if (!session || session.user.role !== 'PHARMACY') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const pharmacy = await prisma.pharmacy.findUnique({
      where: { userId: session.user.id },
      include: {
        user: true,
        menuItem: true,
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

    if (!pharmacy) {
      return NextResponse.json({ error: 'Pharmacy not found' }, { status: 404 })
    }

    return NextResponse.json(pharmacy)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch pharmacy data' },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  const session = await auth()
  
  if (!session || session.user.role !== 'PHARMACY') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { name, address, phone } = await req.json()
    
    const pharmacy = await prisma.pharmacy.create({
      data: {
        userId: session.user.id,
        name,
        address,
        phone
      }
    })

    return NextResponse.json(pharmacy)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create pharmacy profile' },
      { status: 500 }
    )
  }
}

export async function PUT(req: Request) {
  const session = await auth()
  
  if (!session || session.user.role !== 'PHARMACY') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { name, address, phone } = await req.json()
    
    const pharmacy = await prisma.pharmacy.update({
      where: { userId: session.user.id },
      data: {
        name,
        address,
        phone
      }
    })

    return NextResponse.json(pharmacy)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update pharmacy profile' },
      { status: 500 }
    )
  }
}