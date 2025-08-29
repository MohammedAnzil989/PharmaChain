// components/customer/OrderStatusBadge.tsx
'use client'

import { OrderStatus } from '@prisma/client'
import { statusToColor } from '@/lib/utils'

interface OrderStatusBadgeProps {
  status: OrderStatus
}

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${statusToColor(
        status
      )}`}
    >
      {status.replace('_', ' ')}
    </span>
  )
}