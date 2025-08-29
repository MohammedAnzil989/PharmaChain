
'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Pill } from 'lucide-react'

interface MenuItemFormProps {
  isOpen: boolean
  onClose: () => void
  item: {
    id: string
    name: string
    price: number
    quantity?: number
    description?: string
  } | null
  refreshData: () => void
}

export default function MenuItemForm({
  isOpen,
  onClose,
  item,
  refreshData,
}: MenuItemFormProps) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [description, setDescription] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    console.log('Item changed:', item)
    console.log('Current quantity state:', quantity)
    
    if (item && isOpen) {
      console.log('Setting form with item quantity:', item.quantity)
      setName(item.name)
      setPrice(item.price.toString())
      setQuantity(item.quantity !== undefined && item.quantity !== null ? item.quantity.toString() : '1')
      setDescription(item.description || '')
    } else if (!item && isOpen) {
      // Reset form for new item
      setName('')
      setPrice('')
      setQuantity('1')
      setDescription('')
    }
  }, [item, isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate inputs
    if (!name.trim() || !price || parseFloat(price) <= 0) {
      toast.error('Please fill in all required fields with valid values')
      return
    }

    setIsSubmitting(true)

    try {
      const data = {
        name: name.trim(),
        price: parseFloat(price),
        quantity: quantity ? parseInt(quantity, 10) : 1,
        description: description.trim()
      }
      
      console.log('Submitting data:', data)

      if (item) {
        await axios.put(`/api/pharmacy/menu/${item.id}`, data)
        toast.success('Medicine updated successfully')
      } else {
        await axios.post('/api/pharmacy/menu', data)
        toast.success('Medicine added successfully')
      }

      refreshData()
      onClose()
    } catch (error: any) {
      console.error('Error saving medicine:', error)
      toast.error(error.response?.data?.message || 'Failed to save medicine')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    // Allow empty string or positive numbers
    if (value === '' || (/^\d+$/.test(value) && parseInt(value, 10) > 0)) {
      setQuantity(value)
    }
  }

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    // Allow empty string or valid decimal numbers
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setPrice(value)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex items-center mb-4">
          <Pill className="h-5 w-5 text-blue-600 mr-2" />
          <h2 className="text-xl font-semibold">
            {item ? 'Edit Medicine' : 'Add New Medicine'}
          </h2>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Medicine Name*
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Paracetamol 500mg"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Quantity in Stock*
            </label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={handleQuantityChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., 100"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Price per Unit (₹)*
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={price}
              onChange={handlePriceChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., 15.50"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Description (Dosage & Instructions)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="e.g., Take 1 tablet every 6 hours as needed for pain or fever"
              disabled={isSubmitting}
            />
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </>
              ) : (
                <>
                  <Pill className="w-4 h-4 mr-1" />
                  {item ? 'Update Medicine' : 'Add Medicine'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}