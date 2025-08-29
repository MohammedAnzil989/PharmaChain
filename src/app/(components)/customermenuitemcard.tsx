// components/customer/MenuItemCard.tsx
'use client'

import { useState } from 'react'

interface MenuItemCardProps {
  item: {
    id: string
    name: string
    description: string | null
    price: number
  }
  quantity: number
  onAdd: () => void
  onRemove: () => void
  onUpdateInstructions: (instructions: string) => void
}

export default function MenuItemCard({
  item,
  quantity,
  onAdd,
  onRemove,
  onUpdateInstructions,
}: MenuItemCardProps) {
  const [instructions, setInstructions] = useState('')

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-medium text-gray-800">{item.name}</h3>
            <p className="text-gray-600 mt-1">${item.price.toFixed(2)}</p>
          </div>
          <div className="flex items-center space-x-2">
            {quantity > 0 && (
              <button
                onClick={onRemove}
                className="w-8 h-8 flex items-center justify-center bg-red-100 text-red-600 rounded-full hover:bg-red-200"
              >
                -
              </button>
            )}
            {quantity > 0 && (
              <span className="text-gray-800">{quantity}</span>
            )}
            <button
              onClick={onAdd}
              className="w-8 h-8 flex items-center justify-center bg-green-100 text-green-600 rounded-full hover:bg-green-200"
            >
              +
            </button>
          </div>
        </div>
        {item.description && (
          <p className="text-sm text-gray-500 mt-2">{item.description}</p>
        )}
        {quantity > 0 && (
          <div className="mt-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Special Instructions
            </label>
            <input
              type="text"
              value={instructions}
              onChange={(e) => {
                setInstructions(e.target.value)
                onUpdateInstructions(e.target.value)
              }}
              placeholder="Any special requests?"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        )}
      </div>
    </div>
  )
}