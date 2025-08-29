// app/customer/orders/[id]/page.tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { OrderStatus } from "@prisma/client";
import { statusToColor, formatDate } from "@/lib/utils";
import OrderStatusBadge from "@/app/(components)/customerorderbadge";
import OrderActions from "@/app/(components)/customerorderactions";
import VerificationLogs from "@/app/(components)/customerverificationlogs";
import VerificationModal from "@/app/(components)/verficationmodal";
import ReceiptDownload from "@/app/(components)/repicitdownload";
import FoodSupplyChain from "../../../../../../build/contracts/FoodSupplyChain.json";
import { ethers } from "ethers";

interface OrderItem {
  id: string;
  menuItem: {
    name: string;
    price: number;
  };
  quantity: number;
  price: number;
  specialInstructions: string | null;
}

interface OrderDetails {
  id: string;
  status: OrderStatus;
  totalAmount: number;
  createdAt: string;
  receiptUrl: string | null;
  hotel: {
    name: string;
    phone: string;
    address: string;
  };
  items: OrderItem[];
  deliveryman: {
    name: string;
    phone: string;
  } | null;
  verificationLogs: Array<{
    id: string;
    verifiedBy: string;
    verifiedAt: string;
    isVerified: boolean;
    notes: string | null;
  }>;
}

export default function OrderDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);
  const [verificationResult, setVerificationResult] = useState<boolean | null>(
    null
  );
  const [contract, setContract] = useState<ethers.Contract | null>(null);

  // Initialize contract
  useEffect(() => {
    if (window.ethereum) {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = provider.getSigner();
      const foodSupplyChain = new ethers.Contract(
        process.env.NEXT_PUBLIC_CONTRACT_ADDRESS!,
        FoodSupplyChain.abi,
        signer
      );
      setContract(foodSupplyChain);
    }
  }, []);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/api/customer/orders/${id}`);
        setOrder(response.data);
      } catch (error) {
        toast.error("Failed to fetch order details");
        router.push("/customer/dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, router]);

  const cancelOrder = async () => {
    try {
      await axios.put(`/api/customer/orders/${id}`, { status: "CANCELLED" });
      toast.success("Order cancelled successfully");
      // Refresh order data
      const response = await axios.get(`/api/customer/orders/${id}`);
      setOrder(response.data);
    } catch (error) {
      toast.error("Failed to cancel order");
    }
  };

  if (loading || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Order Details</h1>
          <OrderStatusBadge status={order.status} />
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h2 className="text-lg font-semibold mb-2">Pharmacy Information</h2>
              <div className="space-y-2">
                <p>
                  <span className="font-medium">Name:</span> {order.pharmacy.name}
                </p>
                <p>
                  <span className="font-medium"></span>{" "}
                  {order.pharmacy.phone}
                </p>
                <p>
                  <span className="font-medium"></span>{" "}
                  {order.pharmacy.address}
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-lg font-semibold mb-2">Order Information</h2>
              <div className="space-y-2">
                <p>
                  <span className="font-medium">Order ID:</span> #
                  {order.id.substring(0, 8)}
                </p>
                <p>
                  <span className="font-medium">Date:</span>{" "}
                  {formatDate(order.createdAt)}
                </p>
                <p>
                  <span className="font-medium">Total Amount:</span> $
                  {order.totalAmount.toFixed(2)}
                </p>
                <ReceiptDownload
                  orderId={order.id}
                  receiptUrl={order.receiptUrl}
                />
              </div>
            </div>
          </div>

          {order.deliveryman && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-2">
                Delivery Information
              </h2>
              <div className="space-y-2">
                <p>
                  <span className="font-medium">Delivery Person:</span>{" "}
                  {order.deliveryman.name}
                </p>
                <p>
                  <span className="font-medium"></span>{" "}
                  {order.deliveryman.phone}
                </p>
              </div>
            </div>
          )}

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-4">Order Items</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Item
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Quantity
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total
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
                            Note: {item.specialInstructions}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.quantity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        ${item.price.toFixed(2)}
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

          <OrderActions currentStatus={order.status} onCancel={cancelOrder} />
          {order.status === "DELIVERED" && (
            <div className="mt-4">
              <button
                onClick={() => setIsVerificationOpen(true)}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Verify Receipt
              </button>
              {verificationResult !== null && (
                <p
                  className={`mt-2 ${
                    verificationResult ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {verificationResult
                    ? "✓ Receipt verified on blockchain"
                    : "✗ Verification failed on blockchain"}
                </p>
              )}
            </div>
          )}

          <VerificationModal
            orderId={order.id}
            isOpen={isVerificationOpen}
            onClose={() => setIsVerificationOpen(false)}
            onVerify={(isValid) => setVerificationResult(isValid)}
            hotelWalletAddress={order.hotel?.user?.walletAddress}
          />
        </div>

        <VerificationLogs logs={order.verificationLogs} />
      </div>
    </div>
  );
}
