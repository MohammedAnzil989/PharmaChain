// app/delivery/dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import DashboardCard from "@/app/(components)/dashboardcard";
import OrderList from "@/app/(components)/deliveryorderlist";
import RequestList from "@/app/(components)/requestlist";

export default function DeliveryDashboard() {
  const { data: session, status } = useSession();
  const [deliveryData, setDeliveryData] = useState<any>(null);
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"orders" | "requests">("orders");

  useEffect(() => {
    if (status === "authenticated" && session.user.role === "DELIVERYMAN") {
      fetchData();
    }
  }, [status, session]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [deliveryRes, requestsRes] = await Promise.all([
        axios.get("/api/delivery"),
        axios.get("/api/delivery/request"),
      ]);

      setDeliveryData(deliveryRes.data);
      setRequests(requestsRes.data);
    } catch (error) {
      toast.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  if (loading || !deliveryData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  const activeOrders = deliveryData.order.filter(
    (o: any) => !["DELIVERED", "CANCELLED"].includes(o.status)
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Welcome, {deliveryData.name}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <DashboardCard
            title="Active Deliveries"
            value={activeOrders.length.toString()}
            icon="🛵"
          />
          <DashboardCard
            title="Pending Requests"
            value={requests.length.toString()}
            icon="📦"
          />
          <DashboardCard title="Your Rating" value="4.8 ★" icon="⭐" />
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab("orders")}
              className={`px-6 py-4 font-medium ${
                activeTab === "orders"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              My Deliveries
            </button>
            <button
              onClick={() => setActiveTab("requests")}
              className={`px-6 py-4 font-medium ${
                activeTab === "requests"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Delivery Requests ({requests.length})
            </button>
          </div>

          <div className="p-6">
            {activeTab === "orders" ? (
              <OrderList orders={activeOrders} refreshData={fetchData} />
            ) : (
              <RequestList requests={requests} refreshRequests={fetchData} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
