// "use client";

// import { useState, useEffect } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import Link from "next/link";
// import { MapPin, Star, Utensils, Clock, Search } from "lucide-react";

// interface Hotel {
//   id: string;
//   name: string;
//   address: string;
//   rating?: number;
//   cuisine?: string;
//   deliveryTime?: string;
//   image?: string;
// }

// export default function RestaurantList() {
//   const [restaurants, setRestaurants] = useState<Hotel[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");

//   useEffect(() => {
//     const fetchRestaurants = async () => {
//       try {
//         const response = await axios.get("/api/customer/hotel");
//         // Adding sample data that would typically come from the API
//         const enhancedData = response.data.map((hotel: Hotel) => ({
//           ...hotel,
//           rating: Math.floor(Math.random() * 2) + 4, // Random rating between 4-5
//           cuisine: getRandomCuisine(),
//           deliveryTime: `${Math.floor(Math.random() * 20) + 15}-${
//             Math.floor(Math.random() * 20) + 25
//           } min`,
//         }));
//         setRestaurants(enhancedData);
//       } catch (error) {
//         toast.error("Failed to fetch restaurants");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchRestaurants();
//   }, []);

//   const getRandomCuisine = () => {
//     const cuisines = [
//       "Italian",
//       "Chinese",
//       "Indian",
//       "Mexican",
//       "Thai",
//       "Japanese",
//       "American",
//     ];
//     return cuisines[Math.floor(Math.random() * cuisines.length)];
//   };

//   const filteredRestaurants = restaurants.filter(
//     (restaurant) =>
//       restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       restaurant.cuisine?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       restaurant.address.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div className="space-y-4">
//       <div className="sticky top-0 z-10 bg-orange-50 px-1 pt-2 pb-4">
//         <div className="relative">
//           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//             <Search className="h-5 w-5 text-gray-400" />
//           </div>
//           <input
//             type="text"
//             placeholder="Search restaurants, cuisines, or locations"
//             className="pl-10 pr-4 py-3 w-full rounded-xl border border-gray-200 focus:border-orange-400 focus:ring focus:ring-orange-200 focus:ring-opacity-50 bg-gray-50"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//           />
//         </div>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
//         <div className="p-5 border-b border-gray-100 bg-orange-950">
//           <h2 className="text-lg font-bold text-white">
//             Restaurants Near You
//           </h2>
//         </div>

//         {loading ? (
//           <div className="p-12 flex justify-center">
//             <div className="flex flex-col items-center">
//               <div className="animate-pulse flex space-x-4">
//                 <div className="rounded-full bg-orange-200 h-12 w-12"></div>
//                 <div className="flex-1 space-y-4 py-1">
//                   <div className="h-4 bg-orange-200 rounded w-3/4"></div>
//                   <div className="space-y-2">
//                     <div className="h-4 bg-orange-100 rounded"></div>
//                     <div className="h-4 bg-orange-100 rounded w-5/6"></div>
//                   </div>
//                 </div>
//               </div>
//               <p className="text-orange-500 mt-4">
//                 Finding the best restaurants for you...
//               </p>
//             </div>
//           </div>
//         ) : filteredRestaurants.length === 0 ? (
//           <div className="py-12 flex flex-col items-center justify-center text-center px-4">
//             <div className="bg-orange-100 p-3 rounded-full mb-3">
//               <Utensils className="h-8 w-8 text-orange-500" />
//             </div>
//             <h3 className="text-lg font-medium text-gray-900 mb-1">
//               No restaurants found
//             </h3>
//             <p className="text-gray-500 mb-4">
//               Try adjusting your search criteria
//             </p>
//             <button
//               onClick={() => setSearchQuery("")}
//               className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-full transition-colors"
//             >
//               Clear Search
//             </button>
//           </div>
//         ) : (
//           <div className="divide-y divide-gray-100">
//             {filteredRestaurants.map((restaurant) => (
//               <Link
//                 key={restaurant.id}
//                 href={`/customer/hotel/${restaurant.id}`}
//                 className="block"
//               >
//                 <div className="p-4 hover:bg-orange-50 transition-colors">
//                   <div className="flex justify-between">
//                     <div>
//                       <h3 className="font-medium text-gray-900 text-lg">
//                         {restaurant.name}
//                       </h3>

//                       <div className="flex items-center gap-1 mt-1 text-sm text-gray-600">
//                         <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
//                         <span>{restaurant.rating}</span>
//                         <span className="mx-1">•</span>
//                         <span>{restaurant.cuisine}</span>
//                       </div>

//                       <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">
//                         <MapPin className="w-3.5 h-3.5" />
//                         <span className="truncate max-w-xs">
//                           {restaurant.address}
//                         </span>
//                       </div>
//                     </div>

//                     <div className="flex flex-col items-end justify-between">
//                       <div className="h-16 w-16 bg-orange-100 rounded-lg flex items-center justify-center">
//                         <Utensils className="h-8 w-8 text-orange-400" />
//                       </div>
//                       <div className="flex items-center text-sm text-gray-500 mt-2">
//                         <Clock className="w-3.5 h-3.5 mr-1" />
//                         <span>{restaurant.deliveryTime}</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Link from "next/link";
import { MapPin, Star, Pill, Clock, Search, HeartPulse, Syringe } from "lucide-react";

interface Pharmacy {
  id: string;
  name: string;
  address: string;
  rating?: number;
  specialties?: string;
  deliveryTime?: string;
  image?: string;
}

export default function PharmacyList() {
  const [pharmacies, setPharmacies] = useState<Pharmacy[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchPharmacies = async () => {
      try {
        const response = await axios.get("/api/customer/pharmacy");
         console.log("API Response:", response.data);
        const enhancedData = response.data.map((pharmacy: Pharmacy) => ({
          ...pharmacy,
          rating: Math.floor(Math.random() * 2) + 4, // Random rating between 4-5
          specialties: getRandomSpecialty(),
          deliveryTime: `${Math.floor(Math.random() * 20) + 15}-${
            Math.floor(Math.random() * 20) + 25
          } min`,
        }));
        setPharmacies(enhancedData);
      } catch (error) {
        toast.error("Failed to fetch pharmacies");
      } finally {
        setLoading(false);
      }
    };

    fetchPharmacies();
  }, []);

  const getRandomSpecialty = () => {
    const specialties = [
      "General Medicine",
      "Pediatrics",
      "Geriatrics",
      "Compounding",
      "Vaccinations",
      "Home Delivery",
      "24/7 Service"
    ];
    return specialties[Math.floor(Math.random() * specialties.length)];
  };

  const filteredPharmacies = pharmacies.filter(
    (pharmacy) =>
      pharmacy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pharmacy.specialties?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pharmacy.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="sticky top-0 z-10 bg-blue-50 px-1 pt-2 pb-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search pharmacies, specialties, or locations"
            className="pl-10 pr-4 py-3 w-full rounded-xl border border-gray-200 focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50 bg-gray-50"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100 bg-blue-700">
          <h2 className="text-lg font-bold text-white">
            Pharmacies Near You
          </h2>
        </div>

        {loading ? (
          <div className="p-12 flex justify-center">
            <div className="flex flex-col items-center">
              <div className="animate-pulse flex space-x-4">
                <div className="rounded-full bg-blue-200 h-12 w-12"></div>
                <div className="flex-1 space-y-4 py-1">
                  <div className="h-4 bg-blue-200 rounded w-3/4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-blue-100 rounded"></div>
                    <div className="h-4 bg-blue-100 rounded w-5/6"></div>
                  </div>
                </div>
              </div>
              <p className="text-blue-500 mt-4">
                Finding nearby pharmacies...
              </p>
            </div>
          </div>
        ) : filteredPharmacies.length === 0 ? (
          <div className="py-12 flex flex-col items-center justify-center text-center px-4">
            <div className="bg-blue-100 p-3 rounded-full mb-3">
              <Pill className="h-8 w-8 text-blue-500" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">
              No pharmacies found
            </h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your search criteria
            </p>
            <button
              onClick={() => setSearchQuery("")}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-full transition-colors"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredPharmacies.map((pharmacy) => (
              <Link
                key={pharmacy.id}
                href={`/customer/pharmacy/${pharmacy.id}`}
                className="block"
              >
                <div className="p-4 hover:bg-blue-50 transition-colors">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-medium text-gray-900 text-lg">
                        {pharmacy.name}
                      </h3>

                      <div className="flex items-center gap-1 mt-1 text-sm text-gray-600">
                        <Star className="w-4 h-4 text-blue-500 fill-blue-500" />
                        <span>{pharmacy.rating}</span>
                        <span className="mx-1">•</span>
                        <span>{pharmacy.specialties}</span>
                      </div>

                      <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">
                        <MapPin className="w-3.5 h-3.5" />
                        <span className="truncate max-w-xs">
                          {pharmacy.address}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end justify-between">
                      <div className="h-16 w-16 bg-blue-100 rounded-lg flex items-center justify-center">
                        <HeartPulse className="h-8 w-8 text-blue-400" />
                      </div>
                      <div className="flex items-center text-sm text-gray-500 mt-2">
                        <Clock className="w-3.5 h-3.5 mr-1" />
                        <span>{pharmacy.deliveryTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}