"use client"

import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import axios from "axios"
import toast from "react-hot-toast"
import { OrderStatus } from "@prisma/client"
import { statusToColor, formatDate } from "@/lib/utils"
import OrderStatusBadge from "@/app/(components)/ordersbadge"
import OrderActions from "@/app/(components)/orderactions"
import VerificationLogs from "@/app/(components)/verficationlog"
import VerificationModal from "@/app/(components)/verficationmodal"
import ReceiptPopup from "../../../(components)/repicitdownload"
import ReceiptDownload from "../../../(components)/repicitdownload"

interface OrderItem {
  id: string
  menuItem: {
    name: string
    price: number
  }
  quantity: number
  price: number
  specialInstructions: string | null
}

interface OrderDetails {
  id: string
  status: OrderStatus
  totalAmount: number
  createdAt: string
  receiptUrl: string | null
  receiptHash: string | null
  customer: {
    name: string
    phone: string
    address: string
  }
  items: OrderItem[]
  verificationLogs: Array<{
    id: string
    verifiedBy: string
    verifiedAt: string
    isVerified: boolean
    notes: string | null
  }>
}

export default function PharmacyOrderDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [order, setOrder] = useState<OrderDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [isVerificationOpen, setIsVerificationOpen] = useState(false)
  const [isReceiptOpen, setIsReceiptOpen] = useState(false)
  const [verificationResult, setVerificationResult] = useState<boolean | null>(null)

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true)
        const response = await axios.get(`/api/pharmacy/orders/${id}`)
        setOrder(response.data)
      } catch (error) {
        toast.error("Failed to fetch order details")
        // router.push("/hotel/dashboard")
      } finally {
        setLoading(false)
      }
    }

    fetchOrder()
  }, [id, router])

  const updateOrderStatus = async (status: OrderStatus) => {
    try {
      await axios.put(`/api/delivery/orders/${id}`, { status })
      toast.success(`Order status updated to ${status}`)
      const response = await axios.get(`/api/pharmacy/orders/${id}`)
      setOrder(response.data)
    } catch (error) {
      toast.error("Failed to update order status")
    }
  }

  if (loading || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Pharmacy Order Details</h1>
          <OrderStatusBadge status={order.status} />
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h2 className="text-lg font-semibold mb-2">Patient Information</h2>
              <div className="space-y-2">
                <p>
                  <span className="font-medium">Name:</span> {order.customer.name}
                </p>
                <p>
                  {/* <span className="font-medium">Phone:</span> {order.customer.phone} */}
                </p>
                <p>
                  {/* <span className="font-medium">Address:</span> {order.customer.address} */}
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-lg font-semibold mb-2">Order Information</h2>
              <div className="space-y-2">
                <p>
                  <span className="font-medium">Rx #:</span> {order.id.substring(0, 8)}
                </p>
                <p>
                  <span className="font-medium">Date:</span> {formatDate(order.createdAt)}
                </p>
                <p>
                  <span className="font-medium">Total:</span> ${order.totalAmount.toFixed(2)}
                </p>
                <ReceiptDownload
                                  orderId={order.id}
                                  receiptUrl={order.receiptUrl}
                                />
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-4">Prescription Items</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Medication
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Qty
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Strength
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {order.items.map((item) => (
                    <tr key={item.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {item.menuItem.name}
                        </div>
                        {item.specialInstructions && (
                          <div className="text-xs text-gray-500 mt-1">
                            Directions: {item.specialInstructions}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.quantity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.price.toFixed(2)}mg
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        ${(item.quantity * item.price).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <OrderActions
            currentStatus={order.status}
            onStatusChange={updateOrderStatus}
          />

          {order.status === "READY_FOR_PICKUP" && (
            <div className="mt-4">
              <button
                onClick={() => setIsVerificationOpen(true)}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Verify Prescription
              </button>
              {verificationResult !== null && (
                <p className={`mt-2 ${verificationResult ? "text-green-600" : "text-red-600"}`}>
                  {verificationResult ? "✓ Prescription verified" : "✗ Verification failed"}
                </p>
              )}
            </div>
          )}
        </div>

        <VerificationLogs logs={order.verificationLogs} />
      </div>

      {isReceiptOpen && order && (
        <ReceiptPopup
          order={order}
          onClose={() => setIsReceiptOpen(false)}
        />
      )}

      <VerificationModal
        orderId={order.id}
        isOpen={isVerificationOpen}
        onClose={() => setIsVerificationOpen(false)}
        onVerify={(isValid) => setVerificationResult(isValid)}
      />
    </div>
  )
}