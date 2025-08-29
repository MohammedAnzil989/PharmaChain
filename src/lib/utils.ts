import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { OrderStatus } from "@prisma/client";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// lib/utils.ts

export function statusToColor(status: OrderStatus) {
  switch (status) {
    case "PLACED":
      return "bg-blue-100 text-blue-800";
    case "ACCEPTED":
      return "bg-purple-100 text-purple-800";
    case "PREPARING":
      return "bg-yellow-100 text-yellow-800";
    case "READY_FOR_PICKUP":
      return "bg-orange-100 text-orange-800";
    case "IN_TRANSIT":
      return "bg-indigo-100 text-indigo-800";
    case "DELIVERED":
      return "bg-green-100 text-green-800";
    case "CANCELLED":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
}

export function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
