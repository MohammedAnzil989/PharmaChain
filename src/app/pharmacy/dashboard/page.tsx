// /* eslint-disable @typescript-eslint/no-unused-vars */
// // app/hotel/dashboard/page.tsx
// 'use client'

// import { useEffect, useState } from 'react'
// import { useSession } from 'next-auth/react'
// import { redirect } from 'next/navigation'
// import axios from 'axios'
// import toast from 'react-hot-toast'
// import DashboardCard from '@/app/(components)/dashboardcard'
// import OrderTable from '@/app/(components)/ordertable'
// import MenuItems from '@/app/(components)/menuitems'


// interface HotelData {
//   id: string
//   name: string
//   address: string
//   phone: string
//   order: Array<{
//     id: string
//     status: string
//     totalAmount: number
//     createdAt: string
//     customer: {
//       name: string
//     }
//   }>
//   menuItem: Array<{
//     id: string
//     name: string
//     price: number
//   }>
// }

// export default function HotelDashboard() {
//   const { data: session, status } = useSession()
//   const [hotelData, setHotelData] = useState<HotelData | null>(null)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
  

//     if (status === 'authenticated' && session.user.role === 'HOTEL') {
//       fetchHotelData()
//     }
//   }, [status, session])

//   const fetchHotelData = async () => {
//     try {
//       setLoading(true)
//       const response = await axios.get('/api/hotel')
//       setHotelData(response.data)
//     } catch (error) {
//       toast.error('Failed to fetch hotel data')
//     } finally {
//       setLoading(false)
//     }
//   }

//   if (loading || !hotelData) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen p-6">
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-3xl font-bold text-gray-800 mb-6">
//           Welcome, {hotelData.name}
//         </h1>
        
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           <DashboardCard
//             title="Total Orders"
//             value={hotelData.order.length.toString()}
//             icon="📦"
//           />
//           <DashboardCard
//             title="Active Orders"
//             value={hotelData.order.filter(o => !['DELIVERED', 'CANCELLED'].includes(o.status)).length.toString()}
//             icon="🔄"
//           />
//           <DashboardCard
//             title="Menu Items"
//             value={hotelData.menuItem.length.toString()}
//             icon="🍽️"
//           />
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           <div className="lg:col-span-2">
//             <OrderTable orders={hotelData.order} />
//           </div>
//           <div>
//             <MenuItems items={hotelData.menuItem} refreshData={fetchHotelData} />
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }


/* eslint-disable @typescript-eslint/no-unused-vars */
// app/pharmacy/dashboard/page.tsx
// 'use client'

// import { useEffect, useState } from 'react'
// import { useSession } from 'next-auth/react'
// import { redirect } from 'next/navigation'
// import axios from 'axios'
// import toast from 'react-hot-toast'
// import DashboardCard from '@/app/(components)/dashboardcard'
// import PrescriptionTable from '@/app/(components)/prescriptiontable'
// import MedicineStock from '@/app/(components)/medicinestock'

// interface PharmacyData {
//   id: string
//   name: string
//   address: string
//   phone: string
//   prescriptions: Array<{
//     id: string
//     status: string
//     totalAmount: number
//     createdAt: string
//     patient: {
//       name: string
//     }
//     medicines: Array<{
//       name: string
//       dosage: string
//       quantity: number
//     }>
//   }>
//   medicines: Array<{
//     id: string
//     name: string
//     price: number
//     stock: number
//     category: string
//   }>
// }

// export default function PharmacyDashboard() {
//   const { data: session, status } = useSession()
//   const [pharmacyData, setPharmacyData] = useState<PharmacyData | null>(null)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     if (status === 'authenticated' && session.user.role === 'PHARMACY') {
//       fetchPharmacyData()
//     } else if (status === 'unauthenticated') {
//       redirect('/login')
//     }
//   }, [status, session])

//   const fetchPharmacyData = async () => {
//     try {
//       setLoading(true)
//       const response = await axios.get('/api/pharmacy')
//       setPharmacyData(response.data)
//     } catch (error) {
//       toast.error('Failed to fetch pharmacy data')
//       console.error('Error fetching pharmacy data:', error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   if (loading || !pharmacyData) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-blue-50">
//         <div className="flex flex-col items-center">
//           <div className="animate-pulse flex space-x-4 mb-4">
//             <div className="rounded-full bg-blue-400 h-12 w-12"></div>
//           </div>
//           <p className="text-blue-600 font-medium">Loading pharmacy data...</p>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen p-6 bg-blue-50">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-800">
//               Pharmacy Dashboard
//             </h1>
//             <p className="text-blue-600 mt-1">
//               Welcome back, <span className="font-semibold">{pharmacyData.name}</span>
//             </p>
//           </div>
//           <div className="mt-4 md:mt-0 bg-white px-4 py-2 rounded-lg shadow-sm border border-blue-100">
//             <p className="text-sm text-gray-600">{pharmacyData.address}</p>
//             <p className="text-sm text-blue-500">{pharmacyData.phone}</p>
//           </div>
//         </div>
        
//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           <DashboardCard
//             title="Active Prescriptions"
//             value={pharmacyData.prescriptions.filter(p => !['FULFILLED', 'CANCELLED'].includes(p.status)).length.toString()}
//             icon="💊"
//             color="bg-blue-100 text-blue-600"
//           />
//           <DashboardCard
//             title="Total Medicines"
//             value={pharmacyData.medicines.length.toString()}
//             icon="🧪"
//             color="bg-indigo-100 text-indigo-600"
//           />
//           <DashboardCard
//             title="Low Stock Items"
//             value={pharmacyData.medicines.filter(m => m.stock < 10).length.toString()}
//             icon="⚠️"
//             color="bg-amber-100 text-amber-600"
//           />
//         </div>

//         {/* Main Content */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-xl shadow-sm border border-blue-100 overflow-hidden">
//               <div className="px-6 py-4 border-b border-blue-50">
//                 <h2 className="text-lg font-semibold text-gray-800 flex items-center">
//                   <span className="bg-blue-100 p-2 rounded-lg mr-3">
//                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
//                       <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
//                     </svg>
//                   </span>
//                   Recent Prescriptions
//                 </h2>
//               </div>
//               <PrescriptionTable prescriptions={pharmacyData.prescriptions} />
//             </div>
//           </div>
          
//           <div>
//             <div className="bg-white rounded-xl shadow-sm border border-blue-100 overflow-hidden">
//               <div className="px-6 py-4 border-b border-blue-50">
//                 <h2 className="text-lg font-semibold text-gray-800 flex items-center">
//                   <span className="bg-indigo-100 p-2 rounded-lg mr-3">
//                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
//                       <path d="M11 17a1 1 0 001.447.894l4-2A1 1 0 0017 15V9.236a1 1 0 00-1.447-.894l-4 2a1 1 0 00-.553.894V17zM15.211 6.276a1 1 0 000-1.788l-4.764-2.382a1 1 0 00-.894 0L4.789 4.488a1 1 0 000 1.788l4.764 2.382a1 1 0 00.894 0l4.764-2.382zM4.447 8.342A1 1 0 003 9.236V15a1 1 0 00.553.894l4 2A1 1 0 009 17v-5.764a1 1 0 00-.553-.894l-4-2z" />
//                     </svg>
//                   </span>
//                   Medicine Inventory
//                 </h2>
//               </div>
//               <MedicineStock 
//                 medicines={pharmacyData.medicines} 
//                 refreshData={fetchPharmacyData} 
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }



/* eslint-disable @typescript-eslint/no-unused-vars */
// app/pharmacy/dashboard/page.tsx
'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import axios from 'axios'
import toast from 'react-hot-toast'
import DashboardCard from '@/app/(components)/dashboardcard'
import OrderTable from '@/app/(components)/ordertable'
import MenuItems from '@/app/(components)/menuitems'

interface PharmacyData {
  id: string
  name: string
  address: string
  phone: string
  order: Array<{
    id: string
    status: string
    totalAmount: number
    createdAt: string
    customer: {
      name: string
    }
  }>
  medicineItem: Array<{
    id: string
    name: string
    price: number
  }>
}

export default function PharmacyDashboard() {
  const { data: session, status } = useSession()
  const [pharmacyData, setPharmacyData] = useState<PharmacyData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'authenticated' && session.user.role === 'PHARMACY') {
      fetchPharmacyData()
    }
  }, [status, session])

  const fetchPharmacyData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/api/pharmacy')
      setPharmacyData(response.data)
    } catch (error) {
      toast.error('Failed to fetch pharmacy data')
    } finally {
      setLoading(false)
    }
  }
  console.log(pharmacyData,"hello")

  if (loading || !pharmacyData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6 bg-blue-50">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Pharmacy Dashboard, {pharmacyData.name}
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <DashboardCard
            title="Total Prescriptions"
            value={pharmacyData.order.length.toString()}
            icon="💊"
          />
          <DashboardCard
            title="Active Orders"
            value={pharmacyData.order.filter(o => !['DELIVERED', 'CANCELLED'].includes(o.status)).length.toString()}
            icon="🔄"
          />
          <DashboardCard
            title="Medicine Stock"
            value={pharmacyData?.menuItem?.length.toString()}
            icon="🧪"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <OrderTable orders={pharmacyData.order} />
          </div>
          <div>
            <MenuItems items={pharmacyData.menuItem} refreshData={fetchPharmacyData} />
          </div>
        </div>
      </div>
    </div>
  )
}