// app/customer/dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import DashboardCard from "@/app/(components)/customerdashboardcard";
import OrderTable from "@/app/(components)/customerordertable";
import HotelList from "@/app/(components)/pharmalist";
import BlinkingLoader from "@/app/(components)/loader";
import PharmacyList from "@/app/(components)/pharmalist";

interface CustomerData {
  id: string;
  name: string;
  address: string;
  phone: string;
  order: Array<{
    id: string;
    status: string;
    totalAmount: number;
    createdAt: string;
    pharmacy: {
      name: string;
    };
  }>;
}

export default function CustomerDashboard() {
  const { data: session, status } = useSession();
  const [customerData, setCustomerData] = useState<CustomerData | null>(null);
  const [loading, setLoading] = useState(true);
useEffect(() => {
  if (
    status === "authenticated" &&
    session?.user?.role === "CUSTOMER" &&
    !customerData
  ) {
    fetchCustomerData();
  }
}, [status, session, customerData]);

  const fetchCustomerData = async () => {
    try {
      setLoading(true);
      const response = await axios.get("/api/customer");
      setCustomerData(response.data);
    } catch (error) {
      toast.error("Failed to fetch customer data");
    } finally {
      setLoading(false);
    }
  };

  if (loading || !customerData) {
    return <BlinkingLoader />;
  }

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Welcome, {customerData.name}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <DashboardCard
            title="Total Orders"
            value={customerData.order.length.toString()}
            icon="📦"
          />
          <DashboardCard
            title="Active Orders"
            value={customerData.order
              .filter((o) => !["DELIVERED", "CANCELLED"].includes(o.status))
              .length.toString()}
            icon="🔄"
          />
          <DashboardCard title="Favorite Pharmacies" value="3" icon="🏨" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <OrderTable orders={customerData.order} user={session} />
          </div>
          <div>
            <PharmacyList />
          </div>
        </div>
      </div>
    </div>
  );
}


// "use client";

// import { useEffect, useState } from "react";
// import { useSession } from "next-auth/react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { Pill, Syringe, ClipboardList, HeartPulse, Cross } from "lucide-react";
// import DashboardCard from "@/app/(components)/customerdashboardcard";
// import OrderTable from "@/app/(components)/customerordertable";
// import PharmacyList from "@/app/(components)/deliveryorderlist";
// import BlinkingLoader from "@/app/(components)/loader";

// interface CustomerData {
//   id: string;
//   name: string;
//   address: string;
//   phone: string;
//   order: Array<{
//     id: string;
//     status: string;
//     totalAmount: number;
//     createdAt: string;
//     pharmacy: {
//       name: string;
//     };
//     prescriptionRequired: boolean;
//   }>;
// }

// export default function CustomerDashboard() {
//   const { data: session, status } = useSession();
//   const [customerData, setCustomerData] = useState<CustomerData | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (status === "authenticated" && session?.user?.role === "CUSTOMER" && !customerData) {
//       fetchCustomerData();
//     }
//   }, [status, session, customerData]);

//   const fetchCustomerData = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get("/api/customer");
//       setCustomerData(response.data);
//     } catch (error) {
//       toast.error("Failed to fetch customer data");
//     } finally {
//       setLoading(false);
//     }
//   };
// console.log(customerData,"customerData")
//   if (loading || !customerData) {
//     return <BlinkingLoader />;
//   }

//   return (
//     <div className="min-h-screen bg-blue-50 p-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Header Section */}
//         <div className="flex items-center justify-between mb-8">
//           <div>
//             <h1 className="text-3xl font-bold text-blue-800">
//               Welcome, {customerData.name}
//             </h1>
//             <p className="text-blue-600">Your medicine delivery dashboard</p>
//           </div>
//           <div className="bg-white p-3 rounded-full shadow-md">
//             <Cross className="text-blue-600 w-8 h-8" />
//           </div>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
//           <DashboardCard
//             title="Total Orders"
//             value={customerData.order.length.toString()}
//             icon={<Pill className="text-blue-600 w-6 h-6" />}
//             bgColor="bg-white"
//             borderColor="border-blue-100"
//           />
//           <DashboardCard
//             title="Active Orders"
//             value={customerData.order
//               .filter((o) => !["DELIVERED", "CANCELLED"].includes(o.status))
//               .length.toString()}
//             icon={<Syringe className="text-blue-600 w-6 h-6" />}
//             bgColor="bg-white"
//             borderColor="border-blue-100"
//           />
//           <DashboardCard
//             title="Prescription Orders"
//             value={customerData.order
//               .filter((o) => o.prescriptionRequired).length.toString()}
//             icon={<ClipboardList className="text-blue-600 w-6 h-6" />}
//             bgColor="bg-white"
//             borderColor="border-blue-100"
//           />
//           <DashboardCard
//             title="Trusted Pharmacies"
//             value="4"
//             icon={<HeartPulse className="text-blue-600 w-6 h-6" />}
//             bgColor="bg-white"
//             borderColor="border-blue-100"
//           />
//         </div>

//         {/* Main Content */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Orders Table */}
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6">
//               <div className="flex items-center justify-between mb-6">
//                 <h2 className="text-xl font-semibold text-blue-800">
//                   Your Medicine Orders
//                 </h2>
//                 <div className="flex items-center space-x-2">
//                   <ClipboardList className="text-blue-400 w-5 h-5" />
//                   <span className="text-sm text-blue-600">
//                     {customerData.order.filter(o => o.prescriptionRequired).length} require prescription
//                   </span>
//                 </div>
//               </div>
//               <OrderTable orders={customerData.order} user={session} />
//             </div>
//           </div>

//           {/* Pharmacy List */}
//           <div>
//             <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6">
//               <h2 className="text-xl font-semibold text-blue-800 mb-6">
//                 Nearby Pharmacies
//               </h2>
//               <PharmacyList />
//             </div>
            
//             {/* Support Card */}
//             <div className="bg-blue-600 rounded-xl shadow-sm p-6 mt-6 text-white">
//               <h2 className="text-xl font-semibold mb-3">Need Help?</h2>
//               <p className="mb-4 text-blue-100">
//                 Contact our pharmacy support for medication advice or delivery questions.
//               </p>
//               <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition">
//                 Contact Support
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// app/customer/dashboard/page.tsx
// "use client";

// import { useEffect, useState } from "react";
// import { useSession } from "next-auth/react";
// import { redirect } from "next/navigation";
// import axios from "axios";
// import toast from "react-hot-toast";
// import DashboardCard from "@/app/(components)/customerdashboardcard";
// import OrderTable from "@/app/(components)/customerordertable";
// import PharmacyList from "@/app/(components)/hotellist";
// import BlinkingLoader from "@/app/(components)/loader";

// interface CustomerData {
//   id: string;
//   name: string;
//   address: string;
//   phone: string;
//   order: Array<{
//     id: string;
//     status: string;
//     totalAmount: number;
//     createdAt: string;
//     pharmacy: {
//       name: string;
//     };
//   }>;
// }

// export default function CustomerDashboard() {
//   const { data: session, status } = useSession();
//   const [customerData, setCustomerData] = useState<CustomerData | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (
//       status === "authenticated" &&
//       session?.user?.role === "CUSTOMER" &&
//       !customerData
//     ) {
//       fetchCustomerData();
//     }
//   }, [status, session, customerData]);

//   const fetchCustomerData = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get("/api/customer");
//       setCustomerData(response.data);
//     } catch (error) {
//       toast.error("Failed to fetch customer data");
//     } finally {
//       setLoading(false);
//     }
//   };
// console.log(customerData,"hello")
//   if (loading || !customerData) {
//     return <BlinkingLoader />;
//   }
  

//   return (
//     <div className="min-h-screen bg-blue-50 p-6">
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-3xl font-bold text-gray-800 mb-6">
//           Welcome, {customerData.name}
//         </h1>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           <DashboardCard
//             title="Total Prescriptions"
//             value={customerData.order.length.toString()}
//             icon="💊"
//           />
//           <DashboardCard
//             title="Active Orders"
//             value={customerData.order
//               .filter((o) => !["DELIVERED", "CANCELLED"].includes(o.status))
//               .length.toString()}
//             icon="🔄"
//           />
//           <DashboardCard 
//             title="Preferred Pharmacies" 
//             value="3" 
//             icon="🏥" 
//           />
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           <div className="lg:col-span-2">
//             <OrderTable orders={customerData.order} user={session} />
//           </div>
//           <div>
//             <PharmacyList />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }