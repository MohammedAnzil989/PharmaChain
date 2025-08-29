// "use client";

// import Link from "next/link";
// import { OrderStatus } from "@prisma/client";
// import { formatDate } from "@/lib/utils";
// import { Clock, CheckCircle, Truck, Package, Timer } from "lucide-react";

// interface OrderTableProps {
//   orders: Array<{
//     id: string;
//     status: OrderStatus;
//     totalAmount: number;
//     createdAt: string;
//     hotel: {
//       name: string;
//     };
//   }>;
// }

// // Custom status rendering with icons
// const StatusBadge = ({ status }: { status: OrderStatus }) => {
//   const getStatusInfo = () => {
//     switch (status) {
//       case "PLACED":
//         return {
//           icon: <Clock className="w-4 h-4 mr-1" />,
//           color: "bg-amber-100 text-amber-800",
//           text: "Pending",
//         };
//       case "ACCEPTED":
//         return {
//           icon: <CheckCircle className="w-4 h-4 mr-1" />,
//           color: "bg-green-100 text-green-800",
//           text: "Confirmed",
//         };
//       case "PREPARING":
//         return {
//           icon: <Timer className="w-4 h-4 mr-1" />,
//           color: "bg-indigo-100 text-indigo-800",
//           text: "Preparing",
//         };
//       case "READY_FOR_PICKUP":
//         return {
//           icon: <Truck className="w-4 h-4 mr-1" />,
//           color: "bg-blue-100 text-blue-800",
//           text: "On the way",
//         };
//       case "DELIVERED":
//         return {
//           icon: <Package className="w-4 h-4 mr-1" />,
//           color: "bg-green-100 text-green-800",
//           text: "Delivered",
//         };
//       default:
//         return {
//           icon: <Clock className="w-4 h-4 mr-1" />,
//           color: "bg-gray-100 text-gray-800",
//           text: status.replace("_", " "),
//         };
//     }
//   };

//   const { icon, color, text } = getStatusInfo();

//   return (
//     <span
//       className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}
//     >
//       {icon}
//       {text}
//     </span>
//   );
// };

// export default function OrderTable({ orders, user }: OrderTableProps) {
//   console.log(user,"user")
//   if (orders.length === 0) {
//     return (
//       <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
//         <div className="p-5 border-b border-gray-100 bg-orange-950">
//           <h2 className="text-lg font-bold text-black-600">Your Orders</h2>
//         </div>
//         <div className="py-12 flex flex-col items-center justify-center text-center px-4">
//           <div className="bg-orange-100 p-3 rounded-full mb-3">
//             <Package className="h-8 w-8 text-orange-500" />
//           </div>
//           <h3 className="text-lg font-medium text-gray-900 mb-1">
//             No orders yet
//           </h3>
//           <p className="text-gray-500 mb-4">
//             Your order history will appear here
//           </p>
//           <Link
//             href="/customer/restaurants"
//             className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-full transition-colors"
//           >
//             Browse Restaurants
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
//       <div className="p-5 border-b border-gray-100 bg-orange-950">
//         <h2 className="text-lg font-bold text-white">Your Orders</h2>
//       </div>

//       <div className="divide-y divide-gray-100">
//         {orders.map((order) => (
//           <div
//             key={order.id}
//             className="p-4 hover:bg-orange-50 transition-colors"
//           >
//             <div className="flex justify-between items-center">
//               <div>
//                 <div className="flex items-center gap-2">
//                   <h3 className="font-medium text-gray-900">
//                     {order.hotel.name}
//                   </h3>
//                   <StatusBadge status={order.status} />
//                 </div>
//                 <p className="text-sm text-gray-500 mt-1">
//                   Order #{order.id.substring(0, 6)} •{" "}
//                   {formatDate(order.createdAt)}
//                 </p>
//               </div>
//               {user?.user?.role === "CUSTOMER" && (
//                 <div className="flex items-center gap-3">
//                   <span className="font-medium text-gray-900">
//                     ${order.totalAmount.toFixed(2)}
//                   </span>
//                   <Link
//                     href={`/customer/orders/${order.id}`}
//                     className="text-orange-500 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-1 rounded-full text-sm font-medium transition-colors"
//                   >
//                     Details
//                   </Link>
//                 </div>
//               )}
//                {user?.user?.role === "HOTEL" && (
//                 <div className="flex items-center gap-3">
//                   <span className="font-medium text-gray-900">
//                     ${order.totalAmount.toFixed(2)}
//                   </span>
//                   <Link
//                     href={`/hotel/orders/${order.id}`}
//                     className="text-orange-500 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-1 rounded-full text-sm font-medium transition-colors"
//                   >
//                     Details
//                   </Link>
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// "use client";

// import Link from "next/link";
// import { OrderStatus } from "@prisma/client";
// import { formatDate } from "@/lib/utils";
// import { Clock, CheckCircle, Truck, Pill, Syringe, ClipboardList } from "lucide-react";

// interface OrderTableProps {
//   orders: Array<{
//     id: string;
//     status: OrderStatus;
//     totalAmount: number;
//     createdAt: string;
//     pharmacy: {
//       name: string;
//     };
//     prescriptionRequired: boolean;
//   }>;
// }

// // Custom status rendering with medical icons
// const StatusBadge = ({ status }: { status: OrderStatus }) => {
//   const getStatusInfo = () => {
//     switch (status) {
//       case "PLACED":
//         return {
//           icon: <Clock className="w-4 h-4 mr-1" />,
//           color: "bg-blue-100 text-blue-800",
//           text: "Order Received",
//         };
//       case "ACCEPTED":
//         return {
//           icon: <CheckCircle className="w-4 h-4 mr-1" />,
//           color: "bg-green-100 text-green-800",
//           text: "Processing",
//         };
//       case "PREPARING":
//         return {
//           icon: <Pill className="w-4 h-4 mr-1" />,
//           color: "bg-indigo-100 text-indigo-800",
//           text: "Preparing Medicine",
//         };
//       case "READY_FOR_PICKUP":
//         return {
//           icon: <Syringe className="w-4 h-4 mr-1" />,
//           color: "bg-purple-100 text-purple-800",
//           text: "Ready for Dispatch",
//         };
//       case "DELIVERED":
//         return {
//           icon: <ClipboardList className="w-4 h-4 mr-1" />,
//           color: "bg-green-100 text-green-800",
//           text: "Delivered",
//         };
//       default:
//         return {
//           icon: <Clock className="w-4 h-4 mr-1" />,
//           color: "bg-gray-100 text-gray-800",
//           text: status.replace("_", " "),
//         };
//     }
//   };

//   const { icon, color, text } = getStatusInfo();

//   return (
//     <span
//       className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}
//     >
//       {icon}
//       {text}
//     </span>
//   );
// };

// export default function OrderTable({ orders, user }: OrderTableProps) {
//   if (orders.length === 0) {
//     return (
//       <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-blue-100">
//         <div className="p-5 border-b border-blue-100 bg-blue-600">
//           <h2 className="text-lg font-bold text-white">Your Medicine Orders</h2>
//         </div>
//         <div className="py-12 flex flex-col items-center justify-center text-center px-4">
//           <div className="bg-blue-100 p-3 rounded-full mb-3">
//             <Pill className="h-8 w-8 text-blue-500" />
//           </div>
//           <h3 className="text-lg font-medium text-gray-900 mb-1">
//             No orders yet
//           </h3>
//           <p className="text-gray-500 mb-4">
//             Your prescription history will appear here
//           </p>
//           <Link
//             href="/customer/pharmacies"
//             className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-full transition-colors"
//           >
//             Find Pharmacies
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white rounded-xl shadow-sm border border-blue-100 overflow-hidden">
//       <div className="p-5 border-b border-blue-100 bg-blue-600">
//         <h2 className="text-lg font-bold text-white">Your Medicine Orders</h2>
//       </div>

//       <div className="divide-y divide-blue-100">
//         {orders.map((order) => (
//           <div
//             key={order.id}
//             className="p-4 hover:bg-blue-50 transition-colors"
//           >
//             <div className="flex justify-between items-center">
//               <div>
//                 <div className="flex items-center gap-2">
//                   <h3 className="font-medium text-gray-900">
//                     {order.pharmacy.name}
//                   </h3>
//                   <StatusBadge status={order.status} />
//                   {order.prescriptionRequired && (
//                     <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
//                       <ClipboardList className="w-3 h-3 mr-1" />
//                       Prescription
//                     </span>
//                   )}
//                 </div>
//                 <p className="text-sm text-gray-500 mt-1">
//                   Order #{order.id.substring(0, 6)} •{" "}
//                   {formatDate(order.createdAt)}
//                 </p>
//               </div>
//               {user?.user?.role === "CUSTOMER" && (
//                 <div className="flex items-center gap-3">
//                   <span className="font-medium text-gray-900">
//                     ${order.totalAmount.toFixed(2)}
//                   </span>
//                   <Link
//                     href={`/customer/orders/${order.id}`}
//                     className="text-blue-500 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded-full text-sm font-medium transition-colors"
//                   >
//                     Details
//                   </Link>
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



// components/customerordertable.tsx
"use client";

import Link from "next/link";
import { OrderStatus } from "@prisma/client";
import { formatDate } from "@/lib/utils";
import { Clock, CheckCircle, Truck, Pill, CheckCheck, XCircle } from "lucide-react";

interface OrderTableProps {
  orders: Array<{
    id: string;
    status: OrderStatus;
    totalAmount: number;
    createdAt: string;
    pharmacy: {
      name: string;
    };
  }>;
  user: any;
}

const StatusBadge = ({ status }: { status: OrderStatus }) => {
  const getStatusInfo = () => {
    switch (status) {
      case "PLACED":
        return {
          icon: <Clock className="w-4 h-4 mr-1" />,
          color: "bg-amber-100 text-amber-800",
          text: "Pending",
        };
      case "ACCEPTED":
        return {
          icon: <CheckCircle className="w-4 h-4 mr-1" />,
          color: "bg-green-100 text-green-800",
          text: "Accepted",
        };
      case "PREPARING":
        return {
          icon: <Pill className="w-4 h-4 mr-1" />,
          color: "bg-indigo-100 text-indigo-800",
          text: "Preparing",
        };
      case "READY_FOR_PICKUP":
        return {
          icon: <Truck className="w-4 h-4 mr-1" />,
          color: "bg-blue-100 text-blue-800",
          text: "Ready for Pickup",
        };
      case "DELIVERED":
        return {
          icon: <CheckCheck className="w-4 h-4 mr-1" />,
          color: "bg-green-100 text-green-800",
          text: "Delivered",
        };
      case "CANCELLED":
        return {
          icon: <XCircle className="w-4 h-4 mr-1" />,
          color: "bg-red-100 text-red-800",
          text: "Cancelled",
        };
      default:
        return {
          icon: <Clock className="w-4 h-4 mr-1" />,
          color: "bg-gray-100 text-gray-800",
          text: status.replace("_", " "),
        };
    }
  };

  const { icon, color, text } = getStatusInfo();

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
      {icon}
      {text}
    </span>
  );
};

export default function OrderTable({ orders, user }: OrderTableProps) {
  if (orders?.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <div className="p-5 border-b border-gray-100 bg-blue-700">
          <h2 className="text-lg font-bold text-white">Your Prescriptions</h2>
        </div>
        <div className="py-12 flex flex-col items-center justify-center text-center px-4">
          <div className="bg-blue-100 p-3 rounded-full mb-3">
            <Pill className="h-8 w-8 text-blue-500" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">
            No prescriptions yet
          </h3>
          <p className="text-gray-500 mb-4">
            Your prescription history will appear here
          </p>
          <Link
            href="/customer/pharmacies"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-full transition-colors"
          >
            Find Pharmacies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-5 border-b border-gray-100 bg-blue-700">
        <h2 className="text-lg font-bold text-white">Prescription Orders</h2>
      </div>

      <div className="divide-y divide-gray-100">
        {orders?.map((order) => (
          <div
            key={order.id}
            className="p-4 hover:bg-blue-50 transition-colors"
          >
            <div className="flex justify-between items-center">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-gray-900">
                    {order.pharmacy?.name}
                  </h3>
                  <StatusBadge status={order.status} />
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  Prescription #{order.id.substring(0, 6)} •{" "}
                  {formatDate(order.createdAt)}
                </p>
              </div>
              {user?.user?.role === "CUSTOMER" && (
                <div className="flex items-center gap-3">
                  <span className="font-medium text-gray-900">
                    ${order.totalAmount.toFixed(2)}
                  </span>
                  <Link
                    href={`/customer/orders/${order.id}`}
                    className="text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded-full text-sm font-medium transition-colors"
                  >
                    Details
                  </Link>
                </div>
              )}
              {user?.user?.role === "PHARMACY" && (
                <div className="flex items-center gap-3">
                  <span className="font-medium text-gray-900">
                    ${order.totalAmount.toFixed(2)}
                  </span>
                  <Link
                    href={`/pharmacy/orders/${order.id}`}
                    className="text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded-full text-sm font-medium transition-colors"
                  >
                    Details
                  </Link>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}