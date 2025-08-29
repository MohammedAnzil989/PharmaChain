// components/delivery/RequestList.tsx
"use client";

import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { formatDate } from "@/lib/utils";

interface RequestListProps {
  requests: Array<{
    id: string;
    createdAt: string;
    order: {
      id: string;
      customer: {
        name: string;
        phone: string;
      };
      pharmacy: {
        name: string;
        address: string;
      };
      items: Array<{
        quantity: number;
        menuItem: {
          name: string;
          price: number;
        };
      }>;
    };
  }>;
  refreshRequests: () => void;
}

export default function RequestList({
  requests,
  refreshRequests,
}: RequestListProps) {
  const [acceptingId, setAcceptingId] = useState<string | null>(null);

  const handleAccept = async (orderId: string) => {
    try {
      setAcceptingId(orderId);
      await axios.post("/api/delivery/request", { requestId: orderId });
      toast.success("Delivery request accepted!");
      refreshRequests();
    } catch (error) {
      toast.error("Failed to accept request");
    } finally {
      setAcceptingId(null);
    }
  };

  if (requests.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No delivery requests available</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {requests.map((request) => (
        <div
          key={request.id}
          className="bg-white p-4 rounded-lg shadow border border-gray-200"
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="font-medium text-lg">
                Order #{request.order.id.substring(0, 6)}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                <div>
                  <h4 className="text-sm font-medium text-gray-700">
                    Customer
                  </h4>
                  <p>{request.order.customer.name}</p>
                  <p className="text-sm text-gray-500">
                    {request.order.customer.phone}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700">Pharmacy</h4>
                  <p>{request.order.pharmacy.name}</p>
                  <p className="text-sm text-gray-500">
                    {request.order.pharmacy.address}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <h4 className="text-sm font-medium text-gray-700">Medicine</h4>
                <ul className="mt-2 space-y-2">
                  {request.order.items.map((item, index) => (
                    <li key={index} className="flex justify-between">
                      <span>
                        {item.quantity}x {item.menuItem.name}
                      </span>
                      <span>${item.menuItem.price.toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-gray-400 mt-3">
                Requested at: {formatDate(request.createdAt)}
              </p>
            </div>

            <button
              onClick={() => handleAccept(request.order.id)}
              disabled={acceptingId === request.order.id}
              className={`ml-4 px-4 py-2 rounded-md font-medium ${
                acceptingId === request.order.id
                  ? "bg-gray-200 text-gray-500"
                  : "bg-green-600 text-white hover:bg-green-700"
              }`}
            >
              {acceptingId === request.order.id ? "Accepting..." : "Accept"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
