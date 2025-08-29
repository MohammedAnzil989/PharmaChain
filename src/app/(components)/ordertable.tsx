// 'use client'

// import Link from 'next/link'
// import { OrderStatus } from '@prisma/client'
// import { formatDate } from '@/lib/utils'
// import { Clock, CheckCircle, Truck, Package, Timer } from 'lucide-react'

// interface OrderTableProps {
//   orders: Array<{
//     id: string
//     status: OrderStatus
//     totalAmount: number
//     createdAt: string
//     hotel: {
//       name: string
//     }
//   }>
// }

// // Custom status rendering with icons
// const StatusBadge = ({ status }: { status: OrderStatus }) => {
//   const getStatusInfo = () => {
//     switch(status) {
//       case 'PENDING':
//         return { 
//           icon: <Clock className="w-4 h-4 mr-1" />, 
//           color: 'bg-amber-100 text-amber-800',
//           text: 'Pending'
//         }
//       case 'CONFIRMED':
//         return { 
//           icon: <CheckCircle className="w-4 h-4 mr-1" />, 
//           color: 'bg-green-100 text-green-800',
//           text: 'Confirmed'
//         }
//       case 'PREPARING':
//         return { 
//           icon: <Timer className="w-4 h-4 mr-1" />, 
//           color: 'bg-indigo-100 text-indigo-800',
//           text: 'Preparing'
//         }
//       case 'OUT_FOR_DELIVERY':
//         return { 
//           icon: <Truck className="w-4 h-4 mr-1" />, 
//           color: 'bg-blue-100 text-blue-800',
//           text: 'On the way'
//         }
//       case 'DELIVERED':
//         return { 
//           icon: <Package className="w-4 h-4 mr-1" />, 
//           color: 'bg-green-100 text-green-800',
//           text: 'Delivered'
//         }
//       default:
//         return { 
//           icon: <Clock className="w-4 h-4 mr-1" />, 
//           color: 'bg-gray-100 text-gray-800',
//           text: status.replace('_', ' ')
//         }
//     }
//   }

//   const { icon, color, text } = getStatusInfo()

//   return (
//     <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
//       {icon}
//       {text}
//     </span>
//   )
// }

// export default function OrderTable({ orders }: OrderTableProps) {
//   if (orders.length === 0) {
//     return (
//       <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
//         <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-orange-50 to-amber-50">
//           <h2 className="text-lg font-bold text-orange-600">Your Orders</h2>
//         </div>
//         <div className="py-12 flex flex-col items-center justify-center text-center px-4">
//           <div className="bg-orange-100 p-3 rounded-full mb-3">
//             <Package className="h-8 w-8 text-orange-500" />
//           </div>
//           <h3 className="text-lg font-medium text-gray-900 mb-1">No orders yet</h3>
//           <p className="text-gray-500 mb-4">Your order history will appear here</p>
//           <Link 
//             href="/customer/restaurants" 
//             className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-full transition-colors"
//           >
//             Browse Restaurants
//           </Link>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
//       <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-orange-50 to-amber-50">
//         <h2 className="text-lg font-bold text-orange-600">Your Orders</h2>
//       </div>
      
//       <div className="divide-y divide-gray-100">
//         {orders.map((order) => (
//           <div key={order.id} className="p-4 hover:bg-orange-50 transition-colors">
//             <div className="flex justify-between items-center">
//               <div>
//                 <div className="flex items-center gap-2">
//                   <h3 className="font-medium text-gray-900">
//                     {order?.hotel?.name}
//                   </h3>
//                   <StatusBadge status={order.status} />
//                 </div>
//                 <p className="text-sm text-gray-500 mt-1">
//                   Order #{order.id.substring(0, 6)} • {formatDate(order.createdAt)}
//                 </p>
//               </div>
           
//               <div className="flex items-center gap-3">
//                 <span className="font-medium text-gray-900">${order.totalAmount.toFixed(2)}</span>
//                 <Link
//                   href={`/hotel/orders/${order.id}`}
//                   className="text-orange-500 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-1 rounded-full text-sm font-medium transition-colors"
//                 >
//                   Details
//                 </Link>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }


'use client'

import Link from 'next/link'
import { OrderStatus } from '@prisma/client'
import { formatDate } from '@/lib/utils'
import { Clock, CheckCircle, Truck, Package, Timer, Pill, CheckCheck, XCircle } from 'lucide-react'

interface OrderTableProps {
  orders: Array<{
    id: string
    status: OrderStatus
    totalAmount: number
    createdAt: string
    pharmacy: {
      name: string
    }
  }>
}


const StatusBadge = ({ status }: { status: OrderStatus }) => {
  const getStatusInfo = () => {
    switch(status) {
      case 'PLACED':
        return { 
          icon: <Clock className="w-4 h-4 mr-1" />, 
          color: 'bg-amber-100 text-amber-800',
          text: 'Placed'
        }
      case 'ACCEPTED':
        return { 
          icon: <CheckCircle className="w-4 h-4 mr-1" />, 
          color: 'bg-green-100 text-green-800',
          text: 'Accepted'
        }
      case 'PREPARING':
        return { 
          icon: <Pill className="w-4 h-4 mr-1" />, 
          color: 'bg-indigo-100 text-indigo-800',
          text: 'Preparing'
        }
      case 'READY_FOR_PICKUP':
        return { 
          icon: <Package className="w-4 h-4 mr-1" />, 
          color: 'bg-blue-100 text-blue-800',
          text: 'Ready for Pickup'
        }
      case 'IN_TRANSIT':
        return { 
          icon: <Truck className="w-4 h-4 mr-1" />, 
          color: 'bg-purple-100 text-purple-800',
          text: 'In Transit'
        }
      case 'DELIVERED':
        return { 
          icon: <CheckCheck className="w-4 h-4 mr-1" />, 
          color: 'bg-green-100 text-green-800',
          text: 'Delivered'
        }
      case 'CANCELLED':
        return { 
          icon: <XCircle className="w-4 h-4 mr-1" />, 
          color: 'bg-red-100 text-red-800',
          text: 'Cancelled'
        }
      default:
        return { 
          icon: <Clock className="w-4 h-4 mr-1" />, 
          color: 'bg-gray-100 text-gray-800',
          text: status
        }
    }
  }

  const { icon, color, text } = getStatusInfo()

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
      {icon}
      {text}
    </span>
  )
}

// // Custom status rendering with icons
// const StatusBadge = ({ status }: { status: OrderStatus }) => {
//   const getStatusInfo = () => {
//     switch(status) {
//       case 'PENDING':
//         return { 
//           icon: <Clock className="w-4 h-4 mr-1" />, 
//           color: 'bg-amber-100 text-amber-800',
//           text: 'Pending'
//         }
//       case 'CONFIRMED':
//         return { 
//           icon: <CheckCircle className="w-4 h-4 mr-1" />, 
//           color: 'bg-green-100 text-green-800',
//           text: 'Confirmed'
//         }
//       case 'PREPARING':
//         return { 
//           icon: <Pill className="w-4 h-4 mr-1" />, 
//           color: 'bg-indigo-100 text-indigo-800',
//           text: 'Preparing'
//         }
//       case 'OUT_FOR_DELIVERY':
//         return { 
//           icon: <Truck className="w-4 h-4 mr-1" />, 
//           color: 'bg-blue-100 text-blue-800',
//           text: 'On the way'
//         }
//       case 'DELIVERED':
//         return { 
//           icon: <Package className="w-4 h-4 mr-1" />, 
//           color: 'bg-green-100 text-green-800',
//           text: 'Delivered'
//         }
//       default:
//         return { 
//           icon: <Clock className="w-4 h-4 mr-1" />, 
//           color: 'bg-gray-100 text-gray-800',
//           text: status.replace('_', ' ')
//         }
//     }
//   }

//   const { icon, color, text } = getStatusInfo()

//   return (
//     <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
//       {icon}
//       {text}
//     </span>
//   )
// }

export default function OrderTable({ orders }: OrderTableProps) {
  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
          <h2 className="text-lg font-bold text-blue-600">Prescription Orders</h2>
        </div>
        <div className="py-12 flex flex-col items-center justify-center text-center px-4">
          <div className="bg-blue-100 p-3 rounded-full mb-3">
            <Pill className="h-8 w-8 text-blue-500" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">No orders yet</h3>
          <p className="text-gray-500 mb-4">Your prescription orders will appear here</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
        <h2 className="text-lg font-bold text-blue-600">Prescription Orders</h2>
      </div>
      
      <div className="divide-y divide-gray-100">
        {orders.map((order) => (
          <div key={order.id} className="p-4 hover:bg-blue-50 transition-colors">
            <div className="flex justify-between items-center">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-gray-900">
                    {order?.pharmacy?.name}
                  </h3>
                  <StatusBadge status={order.status} />
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  Order #{order.id.substring(0, 6)} • {formatDate(order.createdAt)}
                </p>
              </div>
           
              <div className="flex items-center gap-3">
                <span className="font-medium text-gray-900">${order.totalAmount.toFixed(2)}</span>
                <Link
                  href={`/pharmacy/orders/${order.id}`}
                  className="text-blue-500 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded-full text-sm font-medium transition-colors"
                >
                  Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
