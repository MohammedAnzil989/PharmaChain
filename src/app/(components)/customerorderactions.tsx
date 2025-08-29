// components/customer/OrderActions.tsx
'use client'

import { OrderStatus } from '@prisma/client'
import { useState } from 'react'
import toast from 'react-hot-toast'

interface OrderActionsProps {
  currentStatus: OrderStatus
  onCancel: () => Promise<void>
}

export default function OrderActions({
  currentStatus,
  onCancel,
}: OrderActionsProps) {
  const [isCancelling, setIsCancelling] = useState(false)

  // Only show cancel button if order is still PLACED
  if (currentStatus !== 'PLACED') return null

  return (
    <div className="border-t border-gray-200 pt-4">
      <h3 className="text-sm font-medium text-gray-700 mb-2">Order Actions</h3>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={async () => {
            setIsCancelling(true)
            try {
              await onCancel()
            } finally {
              setIsCancelling(false)
            }
          }}
          disabled={isCancelling}
          className={`px-3 py-1 rounded-md text-sm font-medium ${
            isCancelling
              ? 'bg-gray-200 text-gray-500'
              : 'bg-red-100 text-red-800 hover:bg-red-200'
          }`}
        >
          {isCancelling ? 'Cancelling...' : 'Cancel Order'}
        </button>
      </div>
    </div>
  )
}