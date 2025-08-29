// app/customer/hotels/[id]/page.tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { ethers } from "ethers";
import MenuItemCard from "@/app/(components)/customermenuitemcard";
import OrderSummary from "@/app/(components)/customerordersummary";
import FoodSupplyChain from "../../../../../../build/contracts/FoodSupplyChain.json";

interface MenuItem {
  id: string;
  name: string;
  description: string | null;
  price: number;
}

interface Pharmacy {
  id: string;
  name: string;
  address: string;
  phone: string;
  walletAddress: string; // Added wallet address for blockchain interaction
  menuItem: MenuItem[];
}

interface OrderItem {
  menuItemId: string;
  quantity: number;
  specialInstructions?: string;
}

export default function PharmacyMenuPage() {
  const { id } = useParams();
  const router = useRouter();
  const [pharmacy, setPharmacy] = useState<Pharmacy | null>(null);
  const [loading, setLoading] = useState(true);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const [isConnectingWallet, setIsConnectingWallet] = useState(false);
  const [contract, setContract] = useState<ethers.Contract | null>(null);

  // Initialize contract and connect wallet
  useEffect(() => {
    const initBlockchain = async () => {
      if (window.ethereum) {
        try {
          const provider = new ethers.BrowserProvider(window.ethereum);
          const signer = provider.getSigner();
          const address = await (await signer).getAddress();
          setWalletAddress(address);

          const contractAddress = process.env
            .NEXT_PUBLIC_CONTRACT_ADDRESS as string;
          const foodSupplyChain = new ethers.Contract(
            contractAddress,
            FoodSupplyChain.abi,
            await signer
          );
          setContract(foodSupplyChain);
        } catch (error) {
          console.error("Blockchain initialization error:", error);
        }
      }
    };

    initBlockchain();
  }, []);

  // Connect wallet handler
  const connectWallet = async () => {
    setIsConnectingWallet(true);
    try {
      if (!window.ethereum) {
        throw new Error("Please install MetaMask to continue");
      }

      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      const address = accounts[0];
      setWalletAddress(address);

      // Reinitialize contract with connected wallet
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contractAddress = process.env
        .NEXT_PUBLIC_CONTRACT_ADDRESS as string;
      const foodSupplyChain = new ethers.Contract(
        contractAddress,
        FoodSupplyChain.abi,
        signer
      );
      setContract(foodSupplyChain);

      return address;
    } catch (error) {
      console.error("Wallet connection error:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to connect wallet"
      );
      return null;
    } finally {
      setIsConnectingWallet(false);
    }
  };

  // Fetch hotel data
  useEffect(() => {
    const fetchPharmacy = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/api/customer/pharmacy/${id}`);
        setPharmacy(response.data);
      } catch (error) {
        toast.error("Failed to fetch pharmacy menu");
        router.push("/customer/dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchPharmacy();
  }, [id, router]);

  console.log(pharmacy,"ddd")

  // Order item handlers
  const addToOrder = (menuItemId: string) => {
    setOrderItems((prev) => {
      const existingItem = prev.find((item) => item.menuItemId === menuItemId);
      if (existingItem) {
        return prev.map((item) =>
          item.menuItemId === menuItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );

        
      }
      return [...prev, { menuItemId, quantity: 1 }];
    });
  };

  const removeFromOrder = (menuItemId: string) => {
    setOrderItems((prev) => {
      const existingItem = prev.find((item) => item.menuItemId === menuItemId);
      if (existingItem && existingItem.quantity > 1) {
        return prev.map((item) =>
          item.menuItemId === menuItemId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
      return prev.filter((item) => item.menuItemId !== menuItemId);
    });
  };

  const updateSpecialInstructions = (
    menuItemId: string,
    instructions: string
  ) => {
    setOrderItems((prev) =>
      prev.map((item) =>
        item.menuItemId === menuItemId
          ? { ...item, specialInstructions: instructions }
          : item
      )
    );
  };

  // Generate a receipt hash from order details
  const generateReceiptHash = (orderDetails: any) => {
    const receiptString = JSON.stringify({
      pharmacyId: id,
      customerId: walletAddress,
      items: orderDetails.items,
      total: orderDetails.total,
      timestamp: new Date().toISOString(),
    });
    return ethers.keccak256(ethers.toUtf8Bytes(receiptString));
  };

  // Submit order to blockchain first, then to database
  const submitOrder = async () => {
    if (orderItems.length === 0) {
      toast.error("Please add items to your order");
      return;
    }



    try {
      setIsSubmitting(true);

      // Prepare order details
      const orderDetails = {
        pharmacyId: id,
        items: orderItems.map((item) => {
          const menuItem = pharmacy.menuItem.find(
            (mi) => mi.id === item.menuItemId
          );
          return {
            id: item.menuItemId,
            name: menuItem?.name || "",
            quantity: item.quantity,
            price: menuItem?.price || 0,
            specialInstructions: item.specialInstructions || "",
          };
        }),
        total: orderItems.reduce((sum, item) => {
          const menuItem = pharmacy.menuItem.find(
            (mi) => mi.id === item.menuItemId
          );
          return sum + (menuItem?.price || 0) * item.quantity;
        }, 0),
      };

      // Generate receipt hash
      const receiptHash = generateReceiptHash(orderDetails);

      // Generate a unique order ID
      const orderId = `order-${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 8)}`;

      // Step 1: Place order on blockchain
      console.log("Placing order on blockchain with:", {
        orderId,
        pharmacyAddress: pharmacy.walletAddress,
        receiptHash,
      });

      const tx = await contract.placeOrder(
        orderId,
        pharmacy.walletAddress,
        receiptHash
      );

      const receipt = await tx.wait();
      console.log("Blockchain transaction receipt:", receipt);

      // Step 2: Save order to database
      const response = await axios.post("/api/customer/orders", {
        pharmacyId: id,
        items: orderItems,
        receiptHash,
        blockchainTxHash: tx.hash,
        orderId, // Include the same order ID in database
      });

      toast.success("Order placed successfully!");
      router.push("/customer/dashboard");
    } catch (error) {
      console.error("Order submission error:", error);

      let errorMessage = "Failed to place order";
      if (error instanceof Error) {
        // Handle specific blockchain errors
        if (error.message.includes("user rejected transaction")) {
          errorMessage = "Transaction was rejected";
        } else if (error.message.includes("insufficient funds")) {
          errorMessage = "Insufficient funds for transaction";
        } else {
          errorMessage = error.message;
        }
      }

      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !pharmacy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Pharmacy Name:{pharmacy.name}</h1>
            {/* <p className="text-gray-600 mt-2">Address:{hotel.address}</p> */}
            {/* <p className="text-gray-600">Phone: {hotel.phone}</p> */}
          </div>
          <div className="flex items-center space-x-4">
            {walletAddress ? (
              <div className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full">
                Connected: {walletAddress.substring(0, 6)}...
                {walletAddress.substring(38)}
              </div>
            ) : (
              <button
                onClick={connectWallet}
                disabled={isConnectingWallet}
                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-sm disabled:opacity-50"
              >
                {isConnectingWallet ? "Connecting..." : "Connect Wallet"}
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Medicine</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pharmacy.menuItem.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  quantity={
                    orderItems.find((i) => i.menuItemId === item.id)
                      ?.quantity || 0
                  }
                  onAdd={() => addToOrder(item.id)}
                  onRemove={() => removeFromOrder(item.id)}
                  onUpdateInstructions={(instructions) =>
                    updateSpecialInstructions(item.id, instructions)
                  }
                />
              ))}
            </div>
          </div>
          <div>
            <OrderSummary
              items={orderItems}
              menuItems={pharmacy.menuItem}
              onSubmit={submitOrder}
              isSubmitting={isSubmitting}
              walletConnected={!!walletAddress}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
