/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/customer/orders/route.ts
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
        order: {
          include: {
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

    return NextResponse.json(customer.order)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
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
    const { pharmacyId, items } = await req.json()
    
    // Get customer
    const customer = await prisma.customer.findUnique({
      where: { userId: session.user.id }
    })

    if (!customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 })
    }

    // Calculate total amount and get menu items
    let totalAmount = 0
    const menuItems = await prisma.menuItem.findMany({
      where: {
        id: { in: items.map((item: any) => item.menuItemId) }
      }
    }).then(menuItems =>
      menuItems.filter((menuItem: any) => menuItem.pharmacyId === pharmacyId)
    )

    // Create order items and calculate total
    const orderItems = items.map((item: any) => {
      const menuItem = menuItems.find(mi => mi.id === item.menuItemId)
      if (!menuItem) {
        throw new Error('Menu item not found')
      }
      totalAmount += menuItem.price * item.quantity
      return {
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        price: menuItem.price,
        specialInstructions: item.specialInstructions || null
      }
    })

    // Create the order
    const order = await prisma.order.create({
      data: {
        customerId: customer.id,
        pharmacyId, // Add pharmacyId here
        totalAmount,
        items: {
          create: orderItems
        }
      },
      include: {
        items: {
          include: {
            menuItem: true
          }
        },
        pharmacy: true
      }
    })

    return NextResponse.json(order)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to create order' },
      { status: 500 }
    )
  }
}