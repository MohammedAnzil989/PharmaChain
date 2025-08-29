"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/tabs";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/select";
import { RiSettings4Line, RiArrowDownLine } from "@remixicon/react";
import { I18nProvider, Input, Label, NumberField } from "react-aria-components";
import { cn } from "@/lib/utils";

interface FoodOrderFieldProps {
  className?: string;
  isLast?: boolean;
  defaultValue: number;
  restaurant: string;
  defaultFoodItem: string;
  foodItems: {
    id: string;
    name: string;
    image: string;
  }[];
}

function FoodOrderField({
  className,
  isLast,
  defaultValue,
  restaurant,
  defaultFoodItem,
  foodItems,
}: FoodOrderFieldProps) {
  return (
    <>
      {isLast && (
        <div
          className="size-10 flex items-center justify-center rounded-full bg-gradient-to-b from-orange-500 to-orange-600 shadow-lg absolute top-1/2 -translate-y-1/2"
          aria-hidden="true"
        >
          <RiArrowDownLine className="text-white" size={20} />
        </div>
      )}
      <Card
        className={cn(
          "relative w-full flex-row items-center justify-between gap-2 p-5 bg-white dark:bg-zinc-800/90",
          isLast
            ? "[mask-image:radial-gradient(ellipse_26px_24px_at_50%_0%,transparent_0,_transparent_24px,_black_25px)]"
            : "[mask-image:radial-gradient(ellipse_26px_24px_at_50%_100%,transparent_0,_transparent_24px,_black_25px)]",
          className,
        )}
      >
        {isLast && (
          <div
            className="absolute -top-px left-1/2 -translate-x-1/2 w-[50px] h-[25px] rounded-b-full border-b border-x border-orange-200 dark:border-orange-700/30"
            aria-hidden="true"
          ></div>
        )}
        <div className="grow">
          <I18nProvider locale="en-US">
            <NumberField
              defaultValue={defaultValue}
              minValue={0}
              formatOptions={{
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
                useGrouping: true,
              }}
            >
              <Label className="sr-only">Quantity</Label>
              <Input className="w-full max-w-20 text-2xl font-semibold bg-transparent focus-visible:outline-none py-0.5 px-1 -ml-1 mb-0.5 focus:bg-orange-50 dark:focus:bg-orange-900/20 rounded-lg appearance-none" />
            </NumberField>
          </I18nProvider>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            <span className="text-gray-400 dark:text-gray-500">From: </span>
            {restaurant}
          </div>
        </div>
        <div>
          <Select defaultValue={defaultFoodItem}>
            <SelectTrigger className="p-1 pr-2 h-8 rounded-full border-0 bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/20 dark:hover:bg-orange-900/30 shadow-sm [&>span_svg]:text-orange-600/80 [&>span]:flex [&>span]:items-center [&>span]:gap-2 [&>span_svg]:shrink-0">
              <SelectValue placeholder="Select item" />
            </SelectTrigger>
            <SelectContent
              className="bg-white dark:bg-zinc-800 border-orange-100 dark:border-orange-800/30 shadow-lg [&_*[role=option]>span>svg]:text-orange-600/80 [&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8 [&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2 [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-2 [&_*[role=option]>span>svg]:shrink-0"
              align="center"
            >
              {foodItems.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  <img
                    className="shrink-0 rounded-full shadow-sm"
                    src={item.image}
                    width={24}
                    height={24}
                    alt={item.name}
                  />
                  <span className="truncate text-xs font-medium">
                    {item.name}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Card>
    </>
  );
}

export function FoodDelivery() {
  const foodItems = [
    {
      id: "1",
      name: "Pizza",
      image:
        "https://res.cloudinary.com/dlzlfasou/image/upload/v1741861900/pizza-icon_qwexyz.svg",
    },
    {
      id: "2",
      name: "Burger",
      image:
        "https://res.cloudinary.com/dlzlfasou/image/upload/v1741861900/burger-icon_pxrqnm.svg",
    },
    {
      id: "3",
      name: "Salad",
      image:
        "https://res.cloudinary.com/dlzlfasou/image/upload/v1741861900/salad-icon_krlzwp.svg",
    },
  ];

  function OrderContent() {
    return (
      <>
        <div className="relative flex flex-col items-center gap-1 mb-4">
          <FoodOrderField
            defaultValue={2}
            restaurant="Tasty Pizzeria"
            defaultFoodItem="1"
            foodItems={foodItems}
          />
          <FoodOrderField
            isLast
            defaultValue={1}
            restaurant="Burger Palace"
            defaultFoodItem="2"
            foodItems={foodItems}
          />
        </div>
        <div className="mb-2 ps-3 text-orange-600 dark:text-orange-400 text-xs font-medium">
          Order Summary
        </div>
        <Card className="p-4 gap-0 rounded-[0.75rem] bg-white dark:bg-zinc-800/90">
          <ul className="text-sm">
            <li className="flex items-center justify-between pb-3 mb-3 border-b border-orange-100 dark:border-orange-800/30">
              <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
              <span className="font-medium">$28.50</span>
            </li>
            <li className="flex items-center justify-between pb-3 mb-3 border-b border-orange-100 dark:border-orange-800/30">
              <span className="text-gray-500 dark:text-gray-400">Delivery Fee</span>
              <span className="font-medium">$3.99</span>
            </li>
            <li className="flex items-center justify-between pb-3 mb-3 border-b border-orange-100 dark:border-orange-800/30">
              <span className="text-gray-500 dark:text-gray-400">Total</span>
              <span className="font-medium">$32.49</span>
            </li>
          </ul>
          <Button size="lg" className="w-full bg-orange-500 hover:bg-orange-600 text-white">
            Place Order
          </Button>
          <div className="text-xs text-center mt-3 text-gray-500 dark:text-gray-400">
            Estimated delivery time: <span className="font-medium text-gray-700 dark:text-gray-300">35-45 min</span>
          </div>
        </Card>
      </>
    );
  }

  return (
    <Tabs defaultValue="tab-1" className="flex-1 gap-5">
      <div className="flex items-center gap-2">
        <TabsList className="flex w-full bg-white dark:bg-zinc-800/90 p-0 shadow-sm *:not-first:ms-px border border-orange-100 dark:border-orange-800/30 rounded-lg">
          <TabsTrigger
            value="tab-1"
            className="flex-1 data-[state=active]:shadow-none data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-900/20 text-gray-700 dark:text-gray-300 data-[state=active]:text-orange-600 dark:data-[state=active]:text-orange-400 relative before:absolute before:inset-y-2 before:-left-px before:w-px before:bg-orange-100 dark:before:bg-orange-800/30 first:before:hidden"
          >
            Delivery
          </TabsTrigger>
          <TabsTrigger
            value="tab-2"
            className="flex-1 data-[state=active]:shadow-none data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-900/20 text-gray-700 dark:text-gray-300 data-[state=active]:text-orange-600 dark:data-[state=active]:text-orange-400 relative before:absolute before:inset-y-2 before:-left-px before:w-px before:bg-orange-100 dark:before:bg-orange-800/30 first:before:hidden"
          >
            Pickup
          </TabsTrigger>
          <TabsTrigger
            value="tab-3"
            className="flex-1 data-[state=active]:shadow-none data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-900/20 text-gray-700 dark:text-gray-300 data-[state=active]:text-orange-600 dark:data-[state=active]:text-orange-400 relative before:absolute before:inset-y-2 before:-left-px before:w-px before:bg-orange-100 dark:before:bg-orange-800/30 first:before:hidden"
          >
            Catering
          </TabsTrigger>
        </TabsList>
        <Button
          size="icon"
          variant="ghost"
          className="size-8 shrink-0 text-gray-500 hover:text-orange-600 dark:hover:text-orange-400"
        >
          <span className="sr-only">Settings</span>
          <RiSettings4Line className="size-5" size={20} aria-hidden="true" />
        </Button>
      </div>
      <div className="bg-gradient-to-b from-orange-50 to-white dark:from-orange-950/20 dark:to-zinc-900/80 rounded-2xl p-2">
        <TabsContent value="tab-1">
          <OrderContent />
        </TabsContent>
        <TabsContent value="tab-2">
          <OrderContent />
        </TabsContent>
        <TabsContent value="tab-3">
          <OrderContent />
        </TabsContent>
      </div>
    </Tabs>
  );
}