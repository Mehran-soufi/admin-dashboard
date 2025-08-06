import Head from "@/components/Head";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import React from "react";

interface planItemsType {
  name: string;
  time: string;
  price: number;
  feature: string[];
  color: string;
}

const planItems: planItemsType[] = [
  {
    name: "Free",
    time: "1 month",
    price: 0,
    feature: [
      "Basic support",
      "Limited access to features",
      "No customization options",
    ],
    color: "chart-4",
  },
  {
    name: "Silver",
    time: "1 month",
    price: 9.99,
    feature: [
      "Email support",
      "Access to 50% of features",
      "Single project usage",
    ],
    color: "chart-2",
  },
  {
    name: "Gold",
    time: "3 months",
    price: 24.99,
    feature: [
      "Live chat support",
      "Full feature access",
      "Up to 3 projects",
      "Basic analytics reports",
    ],
    color: "chart-3",
  },
  {
    name: "Platinum",
    time: "6 months",
    price: 44.99,
    feature: [
      "Phone & chat support",
      "Full access + premium tools",
      "Up to 10 projects",
      "Advanced analytics",
      "Dashboard customization",
    ],
    color: "chart-1",
  },
  {
    name: "VIP",
    time: "12 months",
    price: 79.99,
    feature: [
      "Dedicated 24/7 support",
      "Unlimited access",
      "Unlimited projects",
      "Custom dashboard",
      "Exclusive event invites",
      "Special discounts",
    ],
    color: "chart-5",
  },
];

export default function PlanPage() {
  return (
    <div className="flex items-center gap-2 flex-col">
      <Head title="Plan" btn={false} />
      <div className="w-full flex flex-col gap-8">
        {/* plan preview */}
        <div
          className="w-full rounded-lg bg-gradient-to-br from-chart-4 via-chart-4/50 to-chart-4/10
         flex flex-col gap-16 justify-between p-4"
        >
          <div
            className="flex items-center justify-between font-semibold text-xl md:text-2 lg:text-3xl
           font-sans"
          >
            <p className="flex flex-col uppercase gap-1">
              free
              <span className="text-sm font-normal opacity-70 font-mono">
                1 month
              </span>
            </p>
            <span>0 $</span>
          </div>
          <div className="flex items-center justify-between">
            <p className="lg:text-lg md:text-base text-sm">15 days to end</p>
            <Button size="sm">Upgrade</Button>
          </div>
        </div>
        {/* buy plans */}
        <div className="w-full flex items-center justify-center gap-4 flex-wrap">
          {planItems.map((item, index) => (
            <div
              key={index}
              className={`w-full h-[350px] lg:w-1/3 xl:w-1/4 flex flex-col justify-between rounded-lg p-2
                 md:p-3 lg:p-4 bg-accent border border-${item.color} hover:shadow-${item.color} 
                 transition-shadow duration-300`}
            >
              <div className="w-full flex flex-col">
                <div className="w-full flex items-center justify-between flex-wrap border-b py-1">
                  <p className="xl:text-xl md:text-lg text-base font-semibold font-mono">
                    {item.name}
                  </p>
                  <p className="opacity-60">{item.time}</p>
                </div>
                <div className="w-full py-2 flex items-center justify-center border-b">
                  <p
                    className={`xl:text-4xl md:text-3xl text-2xl ${`text-${item.color}`}`}
                  >
                    {item.price} $
                  </p>
                </div>
                <div className="w-full flex flex-col gap-1 py-2">
                  {item.feature.map((feat, index) => (
                    <div key={index} className="flex items-center gap-1">
                      <Check size={16} className="text-ring" />
                      <p>{feat}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-full">
                <Button className="w-full">Buy</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
