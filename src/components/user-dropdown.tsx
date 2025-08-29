import { Avatar, AvatarFallback, AvatarImage } from "@/components/avatar";
import { Button } from "@/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/dropdown-menu";

import {
  RiLogoutBoxLine,
  RiUser3Line,
  RiHeartLine,
  RiMapPinLine,
} from "@remixicon/react";
import { signOut } from "next-auth/react";

export default function UserDropdown({ data }: { data: any }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="h-auto p-0 hover:bg-transparent rounded-full"
        >
          <Avatar className="border-2 border-orange-300">
            <AvatarImage
              src={data?.data?.user?.image}
              width={32}
              height={32}
              alt="Profile image"
            />
            <AvatarFallback className="bg-orange-100 text-orange-600">
              {data?.data?.user?.name?.charAt(0) || "L"}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="max-w-64 bg-white border-orange-100 shadow-lg rounded-xl"
        align="end"
      >
        <DropdownMenuLabel className="flex min-w-0 flex-col bg-orange-50 p-4 rounded-t-lg">
          <span className="truncate text-base font-medium text-orange-900">
            {data?.data?.user?.name || "Liam Bennett"}
          </span>
          <span className="truncate text-xs font-normal text-orange-600">
            {data?.data?.user?.email || "liam@example.com"}
          </span>
          <span className="truncate text-xs font-normal text-orange-500 mt-1">
            {data?.data?.user?.role || "Foodie Level: Gold"}
          </span>
        </DropdownMenuLabel>

        <DropdownMenuGroup className="p-1">
          <DropdownMenuItem className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer rounded-md hover:bg-orange-50">
            <RiUser3Line
              size={18}
              className="text-orange-500"
              aria-hidden="true"
            />
            <span>My Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer rounded-md hover:bg-orange-50">
            <RiHeartLine
              size={18}
              className="text-orange-500"
              aria-hidden="true"
            />
            <span>Favorites</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer rounded-md hover:bg-orange-50">
            <RiMapPinLine
              size={18}
              className="text-orange-500"
              aria-hidden="true"
            />
            <span>My Addresses</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="bg-orange-100" />
        <DropdownMenuItem className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer rounded-md hover:bg-orange-50 text-orange-700">
          <RiLogoutBoxLine
            size={18}
            className="text-orange-500"
            aria-hidden="true"
          />
          <button onClick={() => signOut({ callbackUrl: "/" })}>
            <span>Sign out</span>
          </button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
