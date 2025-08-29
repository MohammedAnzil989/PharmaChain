// components/customer/OrderSummary.tsx
// "use client";

// interface OrderSummaryProps {
//   items: Array<{
//     menuItemId: string;
//     quantity: number;
//     specialInstructions?: string;
//   }>;
//   menuItems: Array<{
//     id: string;
//     name: string;
//     price: number;
//   }>;
//   onSubmit: () => Promise<void>;
//   isSubmitting: boolean;
// }

// export default function OrderSummary({
//   items,
//   menuItems,
//   onSubmit,
//   isSubmitting,
//   walletConnected,
// }: OrderSummaryProps) {
//   const calculateTotal = () => {
//     return items.reduce((total, item) => {
//       const menuItem = menuItems.find((mi) => mi.id === item.menuItemId);
//       if (!menuItem) return total;
//       return total + menuItem.price * item.quantity;
//     }, 0);
//   };

//   return (
//     <div className="bg-white rounded-lg shadow p-6 sticky top-6">
//       <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Order</h2>

//       {items.length === 0 ? (
//         <p className="text-gray-500">No items added yet</p>
//       ) : (
//         <>
//           <div className="divide-y divide-gray-200 mb-4">
//             {items.map((item) => {
//               const menuItem = menuItems.find(
//                 (mi) => mi.id === item.menuItemId
//               );
//               if (!menuItem) return null;

//               return (
//                 <div key={item.menuItemId} className="py-3">
//                   <div className="flex justify-between">
//                     <div>
//                       <p className="font-medium">{menuItem.name}</p>
//                       <p className="text-sm text-gray-500">
//                         {item.quantity} × ${menuItem.price.toFixed(2)}
//                       </p>
//                       {item.specialInstructions && (
//                         <p className="text-xs text-gray-500 mt-1">
//                           Note: {item.specialInstructions}
//                         </p>
//                       )}
//                     </div>
//                     <p className="font-medium">
//                       ${(menuItem.price * item.quantity).toFixed(2)}
//                     </p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           <div className="border-t border-gray-200 pt-4 mb-6">
//             <div className="flex justify-between font-medium text-lg">
//               <span>Total</span>
//               <span>${calculateTotal().toFixed(2)}</span>
//             </div>
//           </div>

//           <button
//             onClick={onSubmit}
//             disabled={isSubmitting}
//             className={`w-full py-2 px-4 rounded-md text-white font-medium ${
//               isSubmitting
//                 ? "bg-blue-400 cursor-not-allowed"
//                 : "bg-blue-600 hover:bg-blue-700"
//             }`}
//           >
//             {isSubmitting ? "Placing Order..." : "Place Order"}
//           </button>
//         </>
//       )}
//     </div>
//   );
// }



"use client";

import { MapPin } from "lucide-react";

interface OrderSummaryProps {
  items: Array<{
    menuItemId: string;
    quantity: number;
    specialInstructions?: string;
  }>;
  menuItems: Array<{
    id: string;
    name: string;
    price: number;
  }>;
  selectedPharmacy?: {
    id: string;
    name: string;
    address?: string;
  };
  onSubmit: () => Promise<void>;
  isSubmitting: boolean;
  walletConnected: boolean;
}

export default function OrderSummary({
  items,
  menuItems,
  selectedPharmacy,
  onSubmit,
  isSubmitting,
  walletConnected,
}: OrderSummaryProps) {
  const calculateTotal = () => {
    return items.reduce((total, item) => {
      const menuItem = menuItems.find((mi) => mi.id === item.menuItemId);
      if (!menuItem) return total;
      return total + menuItem.price * item.quantity;
    }, 0);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 sticky top-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Order</h2>

      {/* Add Pharmacy Info */}
      {selectedPharmacy ? (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <h3 className="font-medium text-blue-800">{selectedPharmacy.name}</h3>
          {selectedPharmacy.address && (
            <p className="text-sm text-gray-600 flex items-center mt-1">
              <MapPin className="w-4 h-4 mr-1" />
              {selectedPharmacy.address}
            </p>
          )}
        </div>
      ) : (
        <p className="text-red-500 mb-4"></p>
      )}

      {items.length === 0 ? (
        <p className="text-gray-500">No items added yet</p>
      ) : (
        <>
          <div className="divide-y divide-gray-200 mb-4">
            {items.map((item) => {
              const menuItem = menuItems.find((mi) => mi.id === item.menuItemId);
              if (!menuItem) return null;

              return (
                <div key={item.menuItemId} className="py-3">
                  <div className="flex justify-between">
                    <div>
                      <p className="font-medium">{menuItem.name}</p>
                      <p className="text-sm text-gray-500">
                        {item.quantity} × ${menuItem.price.toFixed(2)}
                      </p>
                      {item.specialInstructions && (
                        <p className="text-xs text-gray-500 mt-1">
                          Note: {item.specialInstructions}
                        </p>
                      )}
                    </div>
                    <p className="font-medium">
                      ${(menuItem.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-gray-200 pt-4 mb-6">
            <div className="flex justify-between font-medium text-lg">
              <span>Total</span>
              <span>${calculateTotal().toFixed(2)}</span>
            </div>
          </div>

          {/* <button
            onClick={onSubmit}
            disabled={isSubmitting || !selectedPharmacy || !walletConnected}
            className={`w-full py-2 px-4 rounded-md text-white font-medium ${
              isSubmitting || !selectedPharmacy || !walletConnected
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {!selectedPharmacy
              ? "Select a Pharmacy"
              : !walletConnected
              ? "Connect Wallet"
              : isSubmitting
              ? "Placing Order..."
              : "Place Order"}
          </button> */}

          <button
  onClick={onSubmit}
  disabled={isSubmitting || (selectedPharmacy && !walletConnected)}
  className={`w-full py-2 px-4 rounded-md text-white font-medium ${
    isSubmitting || (selectedPharmacy && !walletConnected)
      ? "bg-blue-400 cursor-not-allowed"
      : "bg-blue-600 hover:bg-blue-700"
  }`}
>
  {!selectedPharmacy
    ? "Select a Pharmacy"
    : !walletConnected
    ? "Connect Wallet"
    : isSubmitting
    ? "Placing Order..."
    : "Place Order"}
</button>
        </>
      )}
    </div>
  );
}