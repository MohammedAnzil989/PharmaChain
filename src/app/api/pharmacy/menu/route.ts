/* eslint-disable @typescript-eslint/no-unused-vars */
// app/api/hotel/menu/route.ts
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
      include: { menuItem: true }
    })

    if (!pharmacy) {
      return NextResponse.json({ error: 'Pharmacy not found' }, { status: 404 })
    }

    return NextResponse.json(pharmacy.menuItem)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch menu items' },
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
    const { name, description, price } = await req.json()
    
    const pharmacy = await prisma.pharmacy.findUnique({
      where: { userId: session.user.id }
    })

    if (!pharmacy) {
      return NextResponse.json({ error: 'Pharmacy not found' }, { status: 404 })
    }

    const menuItem = await prisma.menuItem.create({
      data: {
        pharmacyId: pharmacy.id,
        name,
        description,
        price
      }
    })

    return NextResponse.json(menuItem)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create menu item' },
      { status: 500 }
    )
  }
}