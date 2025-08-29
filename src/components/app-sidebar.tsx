// "use client";

// import * as React from "react";
// import Link from "next/link";
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarGroup,
//   SidebarHeader,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
// } from "@/components/sidebar";



// // Updated navigation items for food delivery theme
// const navigationItems = [
//   {
//     title: "Restaurants",
//     url: "#",
//     icon: "v1741795549/restaurant_uo8lqv.svg",
//     isActive: true,
//   },
//   {
//     title: "My Orders",
//     url: "#",
//     icon: "v1741795550/order_history_rxpgv7.svg",
//   },
//   {
//     title: "Favorites",
//     url: "#",
//     icon: "v1741795550/favorites_dfswqp.svg",
//   },
//   {
//     title: "Special Offers",
//     url: "#",
//     icon: "v1741795550/special_offers_klnmrt.svg",
//   },
// ];

// export function FoodDeliverySidebar({
//   ...props
// }: React.ComponentProps<typeof Sidebar>) {
//   return (
//     <Sidebar
//       collapsible="none"
//       className="w-16 sm:w-20 border-none bg-orange-950 dark:bg-orange-950"
//       {...props}
//     >
//       <SidebarHeader className="items-center py-4">
//         <Link className="inline-flex" href="/" aria-label="Go to homepage">
//           {/* Food delivery logo */}
//           <svg
//             className="text-orange-500"
//             xmlns="http://www.w3.org/2000/svg"
//             width="32"
//             height="32"
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           >
//             <title>FoodExpress</title>
//             <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
//             <circle cx="10" cy="11" r="2"></circle>
//             <path d="M8 18h8"></path>
//           </svg>
//         </Link>
//       </SidebarHeader>
//       <SidebarContent className="overflow-visible">
//         <SidebarGroup className="p-4">
//           <SidebarMenu className="gap-4">
//             {navigationItems.map((item) => (
//               <SidebarMenuItem
//                 key={item.title}
//                 className="flex items-center justify-center"
//               >
//                 <span className="relative has-data-[active=true]:before:absolute has-data-[active=true]:before:inset-0 has-data-[active=true]:before:rounded-full has-data-[active=true]:before:bg-orange-300/60 has-data-[active=true]:before:blur-[10px] has-data-[active=true]:before:-left-2 has-data-[active=true]:after:absolute has-data-[active=true]:after:size-1 has-data-[active=true]:after:bg-orange-600 has-data-[active=true]:after:rounded-full has-data-[active=true]:after:right-full has-data-[active=true]:after:top-1/2 has-data-[active=true]:after:-translate-y-1/2 has-data-[active=true]:after:-translate-x-2">
//                   <SidebarMenuButton
//                     asChild
//                     className="relative size-9 sm:size-11 p-0 items-center justify-center rounded-full bg-gradient-to-b from-white to-orange-100 dark:from-orange-900 dark:to-orange-800 shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
//                     tooltip={{
//                       children: item.title,
//                       hidden: false,
//                       className:
//                         "bg-orange-100 text-orange-800 dark:bg-orange-800 dark:text-orange-100",
//                     }}
//                     isActive={item.isActive}
//                   >
//                     <a
//                       href={item.url}
//                       className="flex items-center justify-center text-orange-600 dark:text-orange-200"
//                     >
//                       {/* Food-themed icons */}
//                       {item.title === "Restaurants" && (
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           width="24"
//                           height="24"
//                           viewBox="0 0 24 24"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="2"
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                         >
//                           <path d="M17 9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4" />
//                           <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z" />
//                           <path d="M8 4v5" />
//                           <path d="M16 4v5" />
//                           <path d="M12 4v5" />
//                         </svg>
//                       )}
//                       {item.title === "My Orders" && (
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           width="24"
//                           height="24"
//                           viewBox="0 0 24 24"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="2"
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                         >
//                           <path d="M9 14V7h6v7" />
//                           <circle cx="9" cy="18" r="2" />
//                           <circle cx="15" cy="18" r="2" />
//                           <path d="M19 19H5V5h14v14z" />
//                         </svg>
//                       )}
//                       {item.title === "Favorites" && (
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           width="24"
//                           height="24"
//                           viewBox="0 0 24 24"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="2"
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                         >
//                           <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
//                         </svg>
//                       )}
//                       {item.title === "Special Offers" && (
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           width="24"
//                           height="24"
//                           viewBox="0 0 24 24"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="2"
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                         >
//                           <path d="M10.1 2.182a1 1 0 0 1 1.8 0l2.1 4.256 4.7.684a1 1 0 0 1 .555 1.705l-3.4 3.316.8 4.67a1 1 0 0 1-1.45 1.054L12 15.678l-4.2 2.19a1 1 0 0 1-1.45-1.055l.8-4.67-3.4-3.317a1 1 0 0 1 .555-1.704l4.7-.684 2.1-4.256Z" />
//                         </svg>
//                       )}
//                       <span className="sr-only">{item.title}</span>
//                     </a>
//                   </SidebarMenuButton>
//                 </span>
//               </SidebarMenuItem>
//             ))}
//           </SidebarMenu>
//         </SidebarGroup>
//       </SidebarContent>
//     </Sidebar>
//   );
// }



"use client";

import * as React from "react";
import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/sidebar";

// Updated navigation items for pharmacy theme
const navigationItems = [
  {
    title: "Medicines",
    url: "#",
    icon: "v1741795549/medicine_uo8lqv.svg",
    isActive: true,
  },
  {
    title: "Prescriptions",
    url: "#",
    icon: "v1741795550/prescription_rxpgv7.svg",
  },
  {
    title: "Health Records",
    url: "#",
    icon: "v1741795550/health_records_dfswqp.svg",
  },
  {
    title: "Health Tips",
    url: "#",
    icon: "v1741795550/health_tips_klnmrt.svg",
  },
];

export function PharmacySidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      collapsible="none"
      className="w-16 sm:w-20 border-none bg-blue-900 dark:bg-blue-900"
      {...props}
    >
      <SidebarHeader className="items-center py-4">
        <Link className="inline-flex" href="/" aria-label="Go to homepage">
          {/* Pharmacy logo */}
          <svg
            className="text-blue-400"
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <title>PharmaChain</title>
            <path d="M12 2v20M2 12h20M5 5l14 14M19 5l-14 14"></path>
            <circle cx="12" cy="12" r="4"></circle>
          </svg>
        </Link>
      </SidebarHeader>
      <SidebarContent className="overflow-visible">
        <SidebarGroup className="p-4">
          <SidebarMenu className="gap-4">
            {navigationItems.map((item) => (
              <SidebarMenuItem
                key={item.title}
                className="flex items-center justify-center"
              >
                <span className="relative has-data-[active=true]:before:absolute has-data-[active=true]:before:inset-0 has-data-[active=true]:before:rounded-full has-data-[active=true]:before:bg-blue-300/60 has-data-[active=true]:before:blur-[10px] has-data-[active=true]:before:-left-2 has-data-[active=true]:after:absolute has-data-[active=true]:after:size-1 has-data-[active=true]:after:bg-blue-400 has-data-[active=true]:after:rounded-full has-data-[active=true]:after:right-full has-data-[active=true]:after:top-1/2 has-data-[active=true]:after:-translate-y-1/2 has-data-[active=true]:after:-translate-x-2">
                  <SidebarMenuButton
                    asChild
                    className="relative size-9 sm:size-11 p-0 items-center justify-center rounded-full bg-gradient-to-b from-white to-blue-100 dark:from-blue-800 dark:to-blue-700 shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
                    tooltip={{
                      children: item.title,
                      hidden: false,
                      className:
                        "bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100",
                    }}
                    isActive={item.isActive}
                  >
                    <a
                      href={item.url}
                      className="flex items-center justify-center text-blue-600 dark:text-blue-200"
                    >
                      {/* Medical-themed icons */}
                      {item.title === "Medicines" && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M18 6 6 18" />
                          <path d="m6 6 12 12" />
                          <path d="M12 6v12" />
                          <path d="M18 12H6" />
                        </svg>
                      )}
                      {item.title === "Prescriptions" && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16" />
                          <path d="M15 8h-5" />
                          <path d="M15 12h-5" />
                          <path d="M15 16h-5" />
                        </svg>
                      )}
                      {item.title === "Health Records" && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <path d="M14 2v6h6" />
                          <path d="M16 13H8" />
                          <path d="M16 17H8" />
                          <path d="M10 9H8" />
                        </svg>
                      )}
                      {item.title === "Health Tips" && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                          <path d="m9 12 2 2 4-4" />
                        </svg>
                      )}
                      <span className="sr-only">{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </span>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}