/* eslint-disable @typescript-eslint/no-unused-vars */
// app/api/customer/route.ts
import { NextResponse } from 'next/server'

import prisma from '@/lib/prisma'
import { auth } from '@/lib/auth'


export async function GET() {
  const session = await auth()
  
  if (!session || session.user.role !== 'CUSTOMER') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const customer = await prisma.customer.findUnique({
      where: { userId: session.user.id },
      include: {
        user: true,
        order: {
          include: {
            pharmacy: true,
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

    if (!customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 })
    }

    return NextResponse.json(customer)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch customer data' },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  const session = await auth()
  
  if (!session || session.user.role !== 'CUSTOMER') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { name, address, phone } = await req.json()
    
    const customer = await prisma.customer.create({
      data: {
        userId: session.user.id,
        name,
        address,
        phone
      }
    })

    return NextResponse.json(customer)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create customer profile' },
      { status: 500 }
    )
  }
}

export async function PUT(req: Request) {
  const session = await auth()
  if (!session || session.user.role !== 'CUSTOMER') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { name, address, phone } = await req.json()
    
    const customer = await prisma.customer.update({
      where: { userId: session.user.id },
      data: {
        name,
        address,
        phone
      }
    })

    return NextResponse.json(customer)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update customer profile' },
      { status: 500 }
    )
  }
}