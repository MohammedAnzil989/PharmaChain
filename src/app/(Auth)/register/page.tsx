// "use client";

// import { motion } from "framer-motion";
// import React, { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { FiUser, FiMail, FiLock, FiArrowRight } from "react-icons/fi";
// import {
//   FaPizzaSlice,
//   FaHamburger,
//   FaMotorcycle,
//   FaUtensils,
//   FaStore,
// } from "react-icons/fa";
// import { Label } from "@/components/label";
// import { Input } from "@/components/input";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/select";
// import { Button } from "@/components/button";
// import { ethers } from "ethers";
// import FoodSupplyChain from "../../../../../build/contracts/FoodSupplyChain.json";

// // Type definitions
// type UserRole = "CUSTOMER" | "HOTEL" | "DELIVERYMAN";

// interface FormData {
//   firstName: string;
//   lastName: string;
//   email: string;
//   password: string;
//   role: UserRole;
//   walletAddress: string;
// }

// const Register = () => {
//   const router = useRouter();
//   const [formData, setFormData] = useState<FormData>({
//     firstName: "",
//     lastName: "",
//     email: "",
//     password: "",
//     role: "CUSTOMER",
//     walletAddress: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [isConnectingWallet, setIsConnectingWallet] = useState(false);
//   const [contract, setContract] = useState<ethers.Contract | null>(null);
//   const [provider, setProvider] =
//     useState<ethers.providers.Web3Provider | null>(null);

//   // Initialize contract when component mounts
//   useEffect(() => {
//     const initContract = async () => {
//       if (window.ethereum) {
//         try {
//           const provider = new ethers.BrowserProvider(window.ethereum);
//           const signer = await provider.getSigner();
//           const contractAddress = process.env
//             .NEXT_PUBLIC_CONTRACT_ADDRESS as string;
//           const foodSupplyChain = new ethers.Contract(
//             contractAddress,
//             FoodSupplyChain.abi,
//             signer
//           );
//           setProvider(provider);
//           setContract(foodSupplyChain);
//         } catch (err) {
//           console.error("Contract initialization error:", err);
//         }
//       }
//     };

//     initContract();
//   }, []);

//   // Connect wallet handler
//   const connectWallet = async () => {
//     setIsConnectingWallet(true);
//     setError("");
//     try {
//       if (!window.ethereum) {
//         throw new Error("Please install MetaMask to continue");
//       }

//       const accounts = await window.ethereum.request({
//         method: "eth_requestAccounts",
//       });
//       const address = accounts[0];

//       setFormData((prev) => ({
//         ...prev,
//         walletAddress: address,
//       }));

//       return address;
//     } catch (err) {
//       console.error("Wallet connection error:", err);
//       setError(err instanceof Error ? err.message : "Failed to connect wallet");
//       return null;
//     } finally {
//       setIsConnectingWallet(false);
//     }
//   };

//   // Form change handlers
//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleRoleChange = (value: string) => {
//     setFormData({
//       ...formData,
//       role: value as UserRole,
//     });
//   };

//   // Register user on blockchain
//   const registerOnBlockchain = async (email: string, role: UserRole) => {
//     if (!contract || !provider) {
//       throw new Error("Blockchain connection not initialized");
//     }

//     try {
//       // Convert role to enum value
//       let roleValue;
//       switch (role) {
//         case "HOTEL":
//           roleValue = 1; // HOTEL in enum
//           break;
//         case "DELIVERYMAN":
//           roleValue = 2; // DELIVERY in enum
//           break;
//         default:
//           roleValue = 0; // CUSTOMER in enum
//       }

//       const tx = await contract.registerUser(email, roleValue);
//       await tx.wait();
//       return true;
//     } catch (err) {
//       console.error("Blockchain registration error:", err);
//       throw new Error("Failed to register on blockchain");
//     }
//   };

//   // Form submission handler
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     try {
//       // Step 1: Connect wallet if not already connected
//       let walletAddress = formData.walletAddress;
//       if (!walletAddress) {
//         walletAddress = await connectWallet();
//         if (!walletAddress) return;
//       }

//       // Step 2: Register on blockchain
//       await registerOnBlockchain(formData.email, formData.role);

//       // Step 3: Register in database
//       const response = await fetch("/api/register", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || "Registration failed");
//       }

//       // Redirect based on role

//       router.push("/");
//     } catch (error) {
//       console.error("Registration error:", error);
//       setError(error instanceof Error ? error.message : "Registration failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Role icon helper
//   // Animation variants
//   const containerAnimation = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.3,
//       },
//     },
//   };

//   const itemAnimation = {
//     hidden: { opacity: 0, y: 20 },
//     show: { opacity: 1, y: 0 },
//   };

//   return (
//     <div className="min-h-screen bg-orange-50 flex items-center justify-center p-8">
//       {/* Background elements */}
//       <div className="absolute top-0 left-0 w-full bg-gradient-to-b from-orange-200 to-transparent"></div>
//       <div className="absolute top-20 left-1/4 w-8 h-8 bg-yellow-400 rounded-full opacity-20"></div>
//       <div className="absolute top-40 right-1/3 w-6 h-6 bg-red-400 rounded-full opacity-15"></div>
//       <div className="absolute bottom-1/4 left-1/5 w-10 h-10 bg-orange-300 rounded-full opacity-25"></div>

//       <motion.div
//         initial={{ opacity: 0, scale: 0.95 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.5 }}
//         className="w-full max-w-lg relative z-10"
//       >
//         {/* Glow effect */}
//         <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl blur opacity-30"></div>

//         <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-orange-100">
//           {/* Header */}
//           <div className="bg-gradient-to-r from-orange-400 to-red-500 p-8 relative overflow-hidden">
//             <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400 rounded-full opacity-20 -translate-y-1/2 translate-x-1/2"></div>
//             <div className="absolute bottom-0 left-0 w-40 h-40 bg-red-300 rounded-full opacity-10 translate-y-1/2 -translate-x-1/2"></div>

//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.2 }}
//               className="flex items-center mb-4"
//             >
//               <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm">
//                 <FaHamburger className="text-white text-xl" />
//               </div>
//               <h2 className="ml-3 text-white text-sm font-medium">
//                 FoodChain Registration
//               </h2>
//             </motion.div>

//             <motion.h1
//               initial={{ y: -20, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ delay: 0.1 }}
//               className="text-3xl font-bold text-white"
//             >
//               Join Our Food Network
//             </motion.h1>
//             <motion.p
//               initial={{ y: -10, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ delay: 0.2 }}
//               className="text-orange-50 mt-2 opacity-90 max-w-md"
//             >
//               Register your account to start your food journey
//             </motion.p>
//           </div>

//           {/* Form */}
//           <motion.form
//             variants={containerAnimation}
//             initial="hidden"
//             animate="show"
//             onSubmit={handleSubmit}
//             className="p-8 space-y-6"
//           >
//             {error && (
//               <motion.div
//                 initial={{ opacity: 0, y: -10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-500 text-sm mb-6"
//               >
//                 {error}
//               </motion.div>
//             )}

//             <motion.div
//               variants={itemAnimation}
//               className="grid grid-cols-2 gap-4"
//             >
//               <div className="space-y-2">
//                 <Label htmlFor="firstName">First Name</Label>
//                 <div className="relative">
//                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                     <FiUser className="text-orange-400" />
//                   </div>
//                   <Input
//                     id="firstName"
//                     name="firstName"
//                     type="text"
//                     placeholder="John"
//                     className="pl-10"
//                     value={formData.firstName}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="lastName">Last Name</Label>
//                 <div className="relative">
//                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                     <FiUser className="text-orange-400" />
//                   </div>
//                   <Input
//                     id="lastName"
//                     name="lastName"
//                     type="text"
//                     placeholder="Doe"
//                     className="pl-10"
//                     value={formData.lastName}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>
//               </div>
//             </motion.div>

//             <motion.div variants={itemAnimation} className="space-y-2">
//               <Label htmlFor="email">Email Address</Label>
//               <div className="relative">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <FiMail className="text-orange-400" />
//                 </div>
//                 <Input
//                   id="email"
//                   name="email"
//                   type="email"
//                   placeholder="john@example.com"
//                   className="pl-10"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//             </motion.div>

//             <motion.div variants={itemAnimation} className="space-y-2">
//               <Label htmlFor="password">Password</Label>
//               <div className="relative">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <FiLock className="text-orange-400" />
//                 </div>
//                 <Input
//                   id="password"
//                   name="password"
//                   type="password"
//                   placeholder="••••••••"
//                   className="pl-10"
//                   value={formData.password}
//                   onChange={handleChange}
//                   required
//                   minLength={8}
//                 />
//               </div>
//               <p className="text-xs text-gray-500 mt-1">Minimum 8 characters</p>
//             </motion.div>

//             <motion.div variants={itemAnimation} className="space-y-2">
//               <Label htmlFor="walletAddress">Wallet Address</Label>
//               <div className="relative">
//                 <Input
//                   id="walletAddress"
//                   name="walletAddress"
//                   type="text"
//                   placeholder="Connect your wallet"
//                   className="pr-24"
//                   value={formData.walletAddress}
//                   readOnly
//                 />
//                 <Button
//                   type="button"
//                   onClick={connectWallet}
//                   disabled={isConnectingWallet || !!formData.walletAddress}
//                   className="absolute right-1 top-1/2 -translate-y-1/2 h-8 px-3 text-xs"
//                   variant={formData.walletAddress ? "outline" : "default"}
//                 >
//                   {isConnectingWallet
//                     ? "Connecting..."
//                     : formData.walletAddress
//                     ? "Connected"
//                     : "Connect Wallet"}
//                 </Button>
//               </div>
//               <p className="text-xs text-gray-500 mt-1">
//                 {formData.walletAddress
//                   ? "Wallet connected successfully"
//                   : "Connect your MetaMask wallet to continue"}
//               </p>
//             </motion.div>

//             <motion.div variants={itemAnimation} className="space-y-2">
//               <Label>I am a...</Label>
//               <Select value={formData.role} onValueChange={handleRoleChange}>
//                 <SelectTrigger className="w-full">
//                   <SelectValue placeholder="Select your role" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="CUSTOMER">
//                     <div className="flex items-center">
//                       <FaUtensils className="mr-2 text-orange-500" />
//                       <span>Customer</span>
//                     </div>
//                   </SelectItem>
//                   <SelectItem value="DELIVERYMAN">
//                     <div className="flex items-center">
//                       <FaMotorcycle className="mr-2 text-orange-500" />
//                       <span>Delivery Person</span>
//                     </div>
//                   </SelectItem>
//                   <SelectItem value="HOTEL">
//                     <div className="flex items-center">
//                       <FaStore className="mr-2 text-orange-500" />
//                       <span>Restaurant Owner</span>
//                     </div>
//                   </SelectItem>
//                 </SelectContent>
//               </Select>
//             </motion.div>

//             <motion.div variants={itemAnimation} className="pt-4">
//               <Button
//                 type="submit"
//                 className="w-full"
//                 disabled={loading || !formData.walletAddress}
//               >
//                 {loading ? (
//                   <div className="flex items-center">
//                     <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
//                     <span>Registering...</span>
//                   </div>
//                 ) : (
//                   <div className="flex items-center">
//                     <span>Complete Registration</span>
//                     <FiArrowRight className="ml-2" />
//                   </div>
//                 )}
//               </Button>
//             </motion.div>

//             <motion.div
//               variants={itemAnimation}
//               className="text-center text-sm text-gray-500 mt-4"
//             >
//               Already have an account?{" "}
//               <button
//                 type="button"
//                 onClick={() => router.push("/login")}
//                 className="text-orange-500 hover:text-orange-600 font-medium"
//               >
//                 Sign in instead
//               </button>
//             </motion.div>
//           </motion.form>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default Register;





"use client";

import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FiUser, FiMail, FiLock, FiArrowRight } from "react-icons/fi";
import {
  FaPills,
  FaClinicMedical,
  FaAmbulance,
  FaHospitalUser,
} from "react-icons/fa";
import { GiMedicinePills, GiHealthNormal } from "react-icons/gi";
import { Label } from "@/components/label";
import { Input } from "@/components/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/select";
import { Button } from "@/components/button";
import { ethers } from "ethers";
import PharmaSupplyChain from "../../../../../build/contracts/FoodSupplyChain.json";

// Type definitions
type UserRole = "CUSTOMER" | "PHARMACY" | "DELIVERYMAN";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: UserRole;
  walletAddress: string;
}

const Register = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "CUSTOMER",
    walletAddress: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isConnectingWallet, setIsConnectingWallet] = useState(false);
  const [contract, setContract] = useState<ethers.Contract | null>(null);
  const [provider, setProvider] =
    useState<ethers.providers.Web3Provider | null>(null);

  // Initialize contract when component mounts
  useEffect(() => {
    const initContract = async () => {
      if (window.ethereum) {
        try {
          const provider = new ethers.BrowserProvider(window.ethereum);
          const signer = await provider.getSigner();
          const contractAddress = process.env
            .NEXT_PUBLIC_CONTRACT_ADDRESS as string;
          const pharmaSupplyChain = new ethers.Contract(
            contractAddress,
            PharmaSupplyChain.abi,
            signer
          );
          setProvider(provider);
          setContract(pharmaSupplyChain);
        } catch (err) {
          console.error("Contract initialization error:", err);
        }
      }
    };

    initContract();
  }, []);

  // Connect wallet handler
  const connectWallet = async () => {
    setIsConnectingWallet(true);
    setError("");
    try {
      if (!window.ethereum) {
        throw new Error("Please install MetaMask to continue");
      }

      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      const address = accounts[0];

      setFormData((prev) => ({
        ...prev,
        walletAddress: address,
      }));

      return address;
    } catch (err) {
      console.error("Wallet connection error:", err);
      setError(err instanceof Error ? err.message : "Failed to connect wallet");
      return null;
    } finally {
      setIsConnectingWallet(false);
    }
  };

  // Form change handlers
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRoleChange = (value: string) => {
    setFormData({
      ...formData,
      role: value as UserRole,
    });
  };

  // Register user on blockchain
  const registerOnBlockchain = async (email: string, role: UserRole) => {
    if (!contract || !provider) {
      throw new Error("Blockchain connection not initialized");
    }

    try {
      // Convert role to enum value
      let roleValue;
      switch (role) {
        case "PHARMACY":
          roleValue = 1; // PHARMACY in enum
          break;
        case "DELIVERYMAN":
          roleValue = 2; // DELIVERY in enum
          break;
        default:
          roleValue = 0; // CUSTOMER in enum
      }

      const tx = await contract.registerUser(email, roleValue);
      await tx.wait();
      return true;
    } catch (err) {
      console.error("Blockchain registration error:", err);
      throw new Error("Failed to register on blockchain");
    }
  };

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Step 1: Connect wallet if not already connected
      let walletAddress = formData.walletAddress;
      if (!walletAddress) {
        walletAddress = await connectWallet();
        if (!walletAddress) return;
      }

      // Step 2: Register on blockchain
      await registerOnBlockchain(formData.email, formData.role);

      // Step 3: Register in database
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Registration failed");
      }

      // Redirect based on role
      router.push("/");
    } catch (error) {
      console.error("Registration error:", error);
      setError(error instanceof Error ? error.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  // Animation variants
  const containerAnimation = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-8">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-100 to-transparent"></div>
      <div className="absolute top-20 left-1/4 w-8 h-8 bg-blue-300 rounded-full opacity-20"></div>
      <div className="absolute top-40 right-1/3 w-6 h-6 bg-indigo-400 rounded-full opacity-15"></div>
      <div className="absolute bottom-1/4 left-1/5 w-10 h-10 bg-blue-200 rounded-full opacity-25"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg relative z-10"
      >
        {/* Glow effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl blur opacity-30"></div>

        <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-blue-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-300 rounded-full opacity-20 -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-400 rounded-full opacity-10 translate-y-1/2 -translate-x-1/2"></div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center mb-4"
            >
              <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm">
                <GiMedicinePills className="text-white text-xl" />
              </div>
              <h2 className="ml-3 text-white text-sm font-medium">
                PharmaChain Registration
              </h2>
            </motion.div>

            <motion.h1
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-3xl font-bold text-white"
            >
              Join Our Pharma Network
            </motion.h1>
            <motion.p
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-blue-50 mt-2 opacity-90 max-w-md"
            >
              Register your account to access medical supply chain services
            </motion.p>
          </div>

          {/* Form */}
          <motion.form
            variants={containerAnimation}
            initial="hidden"
            animate="show"
            onSubmit={handleSubmit}
            className="p-8 space-y-6"
          >
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-500 text-sm mb-6"
              >
                {error}
              </motion.div>
            )}

            <motion.div
              variants={itemAnimation}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiUser className="text-blue-500" />
                  </div>
                  <Input
                    id="firstName"
                    name="firstName"
                    type="text"
                    placeholder="John"
                    className="pl-10"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiUser className="text-blue-500" />
                  </div>
                  <Input
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Doe"
                    className="pl-10"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemAnimation} className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiMail className="text-blue-500" />
                </div>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  className="pl-10"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </motion.div>

            <motion.div variants={itemAnimation} className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiLock className="text-blue-500" />
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-10"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Minimum 8 characters</p>
            </motion.div>

            <motion.div variants={itemAnimation} className="space-y-2">
              <Label htmlFor="walletAddress">Wallet Address</Label>
              <div className="relative">
                <Input
                  id="walletAddress"
                  name="walletAddress"
                  type="text"
                  placeholder="Connect your wallet"
                  className="pr-24"
                  value={formData.walletAddress}
                  readOnly
                />
                <Button
                  type="button"
                  onClick={connectWallet}
                  disabled={isConnectingWallet || !!formData.walletAddress}
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-8 px-3 text-xs"
                  variant={formData.walletAddress ? "outline" : "default"}
                >
                  {isConnectingWallet
                    ? "Connecting..."
                    : formData.walletAddress
                    ? "Connected"
                    : "Connect Wallet"}
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {formData.walletAddress
                  ? "Wallet connected successfully"
                  : "Connect your MetaMask wallet to continue"}
              </p>
            </motion.div>

            <motion.div variants={itemAnimation} className="space-y-2">
              <Label>I am a...</Label>
              <Select value={formData.role} onValueChange={handleRoleChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CUSTOMER">
                    <div className="flex items-center">
                      <FaHospitalUser className="mr-2 text-blue-500" />
                      <span>Patient/Customer</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="DELIVERYMAN">
                    <div className="flex items-center">
                      <FaAmbulance className="mr-2 text-blue-500" />
                      <span>Medical Courier</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="PHARMACY">
                    <div className="flex items-center">
                      <FaClinicMedical className="mr-2 text-blue-500" />
                      <span>Pharmacy Owner</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </motion.div>

            <motion.div variants={itemAnimation} className="pt-4">
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
                disabled={loading || !formData.walletAddress}
              >
                {loading ? (
                  <div className="flex items-center">
                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    <span>Registering...</span>
                  </div>
                ) : (
                  <div className="flex items-center">
                    <span>Complete Registration</span>
                    <FiArrowRight className="ml-2" />
                  </div>
                )}
              </Button>
            </motion.div>

            <motion.div
              variants={itemAnimation}
              className="text-center text-sm text-gray-500 mt-4"
            >
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => router.push("/login")}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sign in instead
              </button>
            </motion.div>
          </motion.form>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;