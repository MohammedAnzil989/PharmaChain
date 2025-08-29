// app/api/delivery/route.ts
import { NextResponse } from 'next/server'

import prisma from '@/lib/prisma'
import { auth } from '@/lib/auth'


export async function GET() {
  const session = await auth()
  
  if (!session || session.user.role !== 'DELIVERYMAN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const deliveryman = await prisma.deliveryman.findUnique({
      where: { userId: session.user.id },
      include: {
        user: true,
        order: {
          include: {
            customer: true,
            pharmacy: true
          },
          orderBy: {
            createdAt: 'desc'
          }
        }
      }
    })

    if (!deliveryman) {
      return NextResponse.json({ error: 'Delivery person not found' }, { status: 404 })
    }

    return NextResponse.json(deliveryman)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch delivery person data' },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  const session = await auth()
  
  if (!session || session.user.role !== 'DELIVERYMAN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { name, address, phone } = await req.json()
    
    const deliveryman = await prisma.deliveryman.create({
      data: {
        userId: session.user.id,
        name,
        address,
        phone
      }
    })

    return NextResponse.json(deliveryman)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create delivery person profile' },
      { status: 500 }
    )
  }
}

export async function PUT(req: Request) {
  const session = await auth()
  
  if (!session || session.user.role !== 'DELIVERYMAN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { name, address, phone } = await req.json()
    
    const deliveryman = await prisma.deliveryman.update({
      where: { userId: session.user.id },
      data: {
        name,
        address,
        phone
      }
    })

    return NextResponse.json(deliveryman)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update delivery person profile' },
      { status: 500 }
    )
  }
}