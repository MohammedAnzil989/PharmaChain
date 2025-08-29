// components/delivery/DeliveryActions.tsx
'use client'

import { OrderStatus } from '@prisma/client'
import { useState } from 'react'
import toast from 'react-hot-toast'

interface DeliveryActionsProps {
  currentStatus: OrderStatus
  onStatusChange: (status: OrderStatus) => Promise<void>
}

export default function DeliveryActions({
  currentStatus,
  onStatusChange,
}: DeliveryActionsProps) {
  const [isUpdating, setIsUpdating] = useState(false)

  const handleStatusChange = async (status: OrderStatus) => {
    setIsUpdating(true)
    try {
      await onStatusChange(status)
    } finally {
      setIsUpdating(false)
    }
  }

  if (currentStatus === 'READY_FOR_PICKUP') {
    return (
      <div className="border-t border-gray-200 pt-4">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Pickup Order</h3>
        <button
          onClick={() => handleStatusChange('IN_TRANSIT')}
          disabled={isUpdating}
          className={`px-4 py-2 rounded-md text-white font-medium ${
            isUpdating ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isUpdating ? 'Updating...' : 'Mark as Picked Up'}
        </button>
      </div>
    )
  }

  if (currentStatus === 'IN_TRANSIT') {
    return (
      <div className="border-t border-gray-200 pt-4">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Complete Delivery</h3>
        <button
          onClick={() => handleStatusChange('DELIVERED')}
          disabled={isUpdating}
          className={`px-4 py-2 rounded-md text-white font-medium ${
            isUpdating ? 'bg-green-400' : 'bg-green-600 hover:bg-green-700'
          }`}
        >
          {isUpdating ? 'Updating...' : 'Mark as Delivered'}
        </button>
      </div>
    )
  }

  return null
}