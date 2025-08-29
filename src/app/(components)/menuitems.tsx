// /* eslint-disable @typescript-eslint/no-unused-vars */
// // components/hotel/MenuItems.tsx
// 'use client'

// import { useState } from 'react'
// import axios from 'axios'
// import toast from 'react-hot-toast'
// import MenuItemForm from './menuitemform'


// interface MenuItemsProps {
//   items: Array<{
//     id: string
//     name: string
//     price: number
//   }>
//   refreshData: () => void
// }

// export default function MenuItems({ items, refreshData }: MenuItemsProps) {
//   const [isFormOpen, setIsFormOpen] = useState(false)
//   const [editingItem, setEditingItem] = useState<{
//     id: string
//     name: string
//     price: number
//   } | null>(null)

//   const handleDelete = async (id: string) => {
//     try {
//       await axios.delete(`/api/hotel/menu/${id}`)
//       toast.success('Menu item deleted successfully')
//       refreshData()
//     } catch (error) {
//       toast.error('Failed to delete menu item')
//     }
//   }

//   return (
//     <div className="bg-white rounded-lg shadow">
//       <div className="p-4 border-b border-gray-200 flex justify-between items-center">
//         <h2 className="text-lg font-semibold text-gray-800">Menu Items</h2>
//         <button
//           onClick={() => {
//             setEditingItem(null)
//             setIsFormOpen(true)
//           }}
//           className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
//         >
//           Add Item
//         </button>
//       </div>
//       <div className="divide-y divide-gray-200">
//         {items.map((item) => (
//           <div key={item.id} className="p-4 flex justify-between items-center">
//             <div>
//               <h3 className="font-medium text-gray-800">{item.name}</h3>
//               <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
//             </div>
//             <div className="flex space-x-2">
//               <button
//                 onClick={() => {
//                   setEditingItem(item)
//                   setIsFormOpen(true)
//                 }}
//                 className="text-blue-600 hover:text-blue-800 text-sm"
//               >
//                 Edit
//               </button>
//               <button
//                 onClick={() => handleDelete(item.id)}
//                 className="text-red-600 hover:text-red-800 text-sm"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       <MenuItemForm
//         isOpen={isFormOpen}
//         onClose={() => setIsFormOpen(false)}
//         item={editingItem}
//         refreshData={refreshData}
//       />
//     </div>
//   )
// }




/* eslint-disable @typescript-eslint/no-unused-vars */
// components/pharmacy/MenuItems.tsx
'use client'

import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import MedicineItemForm from './menuitemform'

interface MenuItemsProps {
  items: Array<{
    id: string
    name: string
    price: number
  }>
  refreshData: () => void
}

export default function MenuItems({ items, refreshData }: MenuItemsProps) {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<{
    id: string
    name: string
    price: number
  } | null>(null)

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`/api/pharmacy/medicine/${id}`)
      toast.success('Medicine deleted successfully')
      refreshData()
    } catch (error) {
      toast.error('Failed to delete medicine')
    }
  }

  return (
    <div className="bg-white rounded-lg shadow border border-gray-100">
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-800">Medicine Inventory</h2>
        <button
          onClick={() => {
            setEditingItem(null)
            setIsFormOpen(true)
          }}
          className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
        >
          Add Medicine
        </button>
      </div>
      <div className="divide-y divide-gray-200">
        {items?.map((item) => (
          <div key={item.id} className="p-4 flex justify-between items-center">
            <div>
              <h3 className="font-medium text-gray-800">{item.name}</h3>
              <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => {
                  setEditingItem(item)
                  setIsFormOpen(true)
                }}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="text-red-600 hover:text-red-800 text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <MedicineItemForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        item={editingItem}
        refreshData={refreshData}
      />
    </div>
  )
}