"use client";
import React from "react";
import { HandCoins } from "lucide-react";
import AppCalendar from "./AppCalendar";

function Title({ title }: { title: string }) {
  return (
    <div className="w-full flex items-center justify-between border-b pb-2">
      <div className="flex items-center gap-1">
        <HandCoins className="opacity-70" size={18} />
        <p className="font-semibold opacity-80">{title}</p>
      </div>
      <div className="flex flex-col gap-3">
        <AppCalendar />
      </div>
    </div>
  );
}

export default Title;
