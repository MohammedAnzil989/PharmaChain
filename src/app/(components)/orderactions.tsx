// components/hotel/OrderActions.tsx
"use client";

import { OrderStatus } from "@prisma/client";
import { useState } from "react";
import toast from "react-hot-toast";

interface OrderActionsProps {
  currentStatus: OrderStatus;
  onStatusChange: (status: OrderStatus) => void;

}

const statusTransitions: Record<OrderStatus, OrderStatus[]> = {
  PLACED: ["ACCEPTED", "CANCELLED"],
  ACCEPTED: ["PREPARING", "CANCELLED"],
  PREPARING: ["READY_FOR_PICKUP"],
  READY_FOR_PICKUP: ["IN_TRANSIT"],
  IN_TRANSIT: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
};

export default function OrderActions({
  currentStatus,
  onStatusChange,
 
}: OrderActionsProps) {
  const [isChanging, setIsChanging] = useState(false);

  const availableStatuses = statusTransitions[currentStatus];

  if (availableStatuses.length === 0) return null;

  return (
    <div className="border-t border-gray-200 pt-4">
      <h3 className="text-sm font-medium text-gray-700 mb-2">Update Status</h3>
      <div className="flex flex-wrap gap-2">
        {availableStatuses.map((status) => (
          <button
            key={status}
            onClick={async () => {
              setIsChanging(true);
              try {
                await onStatusChange(status);
              } finally {
                setIsChanging(false);
              }
            }}
            disabled={isChanging}
            className={`px-3 py-1 rounded-md text-sm font-medium ${
              isChanging
                ? "bg-gray-200 text-gray-500"
                : "bg-blue-100 text-blue-800 hover:bg-blue-200"
            }`}
          >
            {status.replace("_", " ")}
          </button>
        ))}

        {currentStatus === "PREPARING" && (
          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-sm font-medium text-gray-700 mb-2">
              Order Status
            </h3>
            <button
              onClick={() => onStatusChange("READY_FOR_PICKUP")}
              disabled={isChanging}
              className={`px-3 py-1 rounded-md text-sm font-medium ${
                isChanging
                  ? "bg-gray-200 text-gray-500"
                  : "bg-orange-100 text-orange-800 hover:bg-orange-200"
              }`}
            >
              {isChanging ? "Updating..." : "Mark as Ready for Pickup"}
            </button>
            <p className="text-xs text-gray-500 mt-2">
              This will notify available delivery persons
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
