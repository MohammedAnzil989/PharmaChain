// "use client";

// import { useId } from "react";
// import { PharmacySidebar } from "@/components/app-sidebar";

// import UserDropdown from "@/components/user-dropdown";
// import { RiSearch2Line, RiShoppingBag2Line } from "@remixicon/react";
// import ThemeToggle from "@/components/theme-toggle";

// import { Input } from "./input";
// import { SidebarInset, SidebarProvider } from "./sidebar";
// import { usePathname } from "next/navigation";
// import { useSession } from "next-auth/react";
// import { Badge } from "@/components/badge";

// export default function AppLayout({ children }: { children: React.ReactNode }) {
//   const id = useId();
//   const data = useSession();

//   const pathname = usePathname();

//   // List of routes where we want minimal layout
//   const minimalLayoutRoutes = ["/", "/register"];

//   // If on auth page or no session, return minimal layout
//   if (minimalLayoutRoutes.includes(pathname) || data?.data?.user === null) {
//     return <main className="w-full">{children}</main>;
//   }

//   return (
//     <div className="flex h-svh bg-orange-50">
//       <SidebarProvider>
//         <PharmacySidebar />
//         <SidebarInset className="overflow-auto bg-orange-50 dark:bg-orange-950">
//           <header className="bg-orange-800 backdrop-blur-sm sticky top-0 z-50 shadow-sm border-none">
//             <div className="flex shrink-0 items-center gap-2 border-none border-orange-100 py-4 w-full max-w-7xl mx-auto px-4">
//               <div className="flex-1">
//                 <div className="relative inline-flex">
//                   <Input
//                     id={id}
//                     className="h-10 ps-9 pe-9 bg-orange-50 border-orange-200 rounded-full w-fit min-w-64 placeholder-orange-400"
//                     aria-label="Search restaurants or dishes"
//                     placeholder="Search for delicious food..."
//                   />
//                   <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-orange-500">
//                     <RiSearch2Line size={20} aria-hidden="true" />
//                   </div>
//                   <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center justify-center pe-3 text-orange-400">
//                     <kbd className="inline-flex size-5 max-h-full items-center justify-center rounded bg-white shadow-sm px-1 font-[inherit] text-[0.625rem] font-medium text-orange-500">
//                       /
//                     </kbd>
//                   </div>
//                 </div>
//               </div>
//               <div className="flex items-center gap-4">
//                 <Button variant="ghost" className="relative text-orange-500 hover:text-orange-600 hover:bg-orange-100 rounded-full p-2">
//                   <RiShoppingBag2Line size={24} />
//                   <Badge className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs h-5 w-5 flex items-center justify-center p-0 rounded-full">3</Badge>
//                 </Button>
            
//                 <UserDropdown data={data} />
//               </div>
//             </div>
//           </header>
//           <main className="w-full p-4 bg-pattern-food">{children}</main>
//         </SidebarInset>
//       </SidebarProvider>
//     </div>
//   );
// }

// // Adding food-themed Button component
// const Button = ({ 
//   children, 
//   variant = "default", 
//   className = "", 
//   ...props 
// }) => {
//   const variantClasses = {
//     default: "bg-orange-500 hover:bg-orange-600 text-white",
//     ghost: "bg-transparent hover:bg-orange-50",
//     outline: "border border-orange-300 hover:bg-orange-50"
//   };
  
//   return (
//     <button 
//       className={`${variantClasses[variant]} ${className} transition-colors`}
//       {...props}
//     >
//       {children}
//     </button>
//   );
// };



"use client";

import { useId } from "react";
import { PharmacySidebar } from "@/components/app-sidebar";
import UserDropdown from "@/components/user-dropdown";
import { RiSearch2Line, RiMedicineBottleLine } from "@remixicon/react";
import ThemeToggle from "@/components/theme-toggle";
import { Input } from "./input";
import { SidebarInset, SidebarProvider } from "./sidebar";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { Badge } from "@/components/badge";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const id = useId();
  const data = useSession();
  const pathname = usePathname();

  // List of routes where we want minimal layout
  const minimalLayoutRoutes = ["/", "/register"];

  // If on auth page or no session, return minimal layout
  if (minimalLayoutRoutes.includes(pathname) || data?.data?.user === null) {
    return <main className="w-full">{children}</main>;
  }

  return (
    <div className="flex h-svh bg-blue-50">
      <SidebarProvider>
        <PharmacySidebar />
        <SidebarInset className="overflow-auto bg-blue-50 dark:bg-blue-900">
          <header className="bg-blue-700 backdrop-blur-sm sticky top-0 z-50 shadow-sm border-none">
            <div className="flex shrink-0 items-center gap-2 border-none border-blue-100 py-4 w-full max-w-7xl mx-auto px-4">
              <div className="flex-1">
                <div className="relative inline-flex">
                  <Input
                    id={id}
                    className="h-10 ps-9 pe-9 bg-blue-50 border-blue-200 rounded-full w-fit min-w-64 placeholder-blue-400"
                    aria-label="Search medicines or prescriptions"
                    placeholder="Search medicines or prescriptions..."
                  />
                  <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-blue-500">
                    <RiSearch2Line size={20} aria-hidden="true" />
                  </div>
                  <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center justify-center pe-3 text-blue-400">
                    <kbd className="inline-flex size-5 max-h-full items-center justify-center rounded bg-white shadow-sm px-1 font-[inherit] text-[0.625rem] font-medium text-blue-500">
                      /
                    </kbd>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Button variant="ghost" className="relative text-blue-500 hover:text-blue-600 hover:bg-blue-100 rounded-full p-2">
                  <RiMedicineBottleLine size={24} />
                  <Badge className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs h-5 w-5 flex items-center justify-center p-0 rounded-full">3</Badge>
                </Button>
            
                <UserDropdown data={data} />
              </div>
            </div>
          </header>
          <main className="w-full p-4 bg-pattern-medicine">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

// Updated Button component with medical theme
const Button = ({ 
  children, 
  variant = "default", 
  className = "", 
  ...props 
}) => {
  const variantClasses = {
    default: "bg-blue-600 hover:bg-blue-700 text-white",
    ghost: "bg-transparent hover:bg-blue-50",
    outline: "border border-blue-300 hover:bg-blue-50"
  };
  
  return (
    <button 
      className={`${variantClasses[variant]} ${className} transition-colors`}
      {...props}
    >
      {children}
    </button>
  );
};