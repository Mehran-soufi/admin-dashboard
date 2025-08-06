"use client";
import Head from "@/components/Head";
import { Switch } from "@/components/ui/switch";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Copyright, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Input } from "@/components/ui/input";
import { CalendarType, useCalendar } from "@/context/CalendarProvider";
import Link from "next/link";

export default function SettingsPage() {
  const { setTheme } = useTheme();
  const { calendarType, setCalendarType } = useCalendar();

  return (
    <div className="flex items-center gap-2 flex-col">
      <Head title="Setting" btn={false} />
      <div className="w-full min-h-[70vh] py-2 flex flex-col justify-between">
        {/* Setting Item */}
        <div className="flex flex-col gap-2">
          {/* Notifications */}
          <div className="flex items-center justify-between flex-wrap gap-2 rounded-lg shadow-md shadow-background p-1 md:p-2">
            <div className="flex flex-col gap-1">
              <p className="font-semibold xl:text-xl md:text-lg">
                Enable notifications
              </p>
              <span className="md:text-base text-sm opacity-70">
                You can receive in-app notifications.
              </span>
            </div>
            <Switch
              className="cursor-pointer data-[state=checked]:bg-green-600
             dark:data-[state=checked]:bg-green-500"
            />
          </div>
          {/* Theme */}
          <div className="flex items-center justify-between flex-wrap gap-2 rounded-lg shadow-md shadow-background p-1 md:p-2">
            <div className="flex flex-col gap-1">
              <p className="font-semibold xl:text-xl md:text-lg">App theme</p>
              <span className="md:text-base text-sm opacity-70">
                Set the app theme mode.
              </span>
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center overflow-hidden bg-background">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="cursor-pointer"
                  >
                    <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                    <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                    <span className="sr-only">Toggle theme</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setTheme("light")}>
                    Light
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("dark")}>
                    Dark
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("system")}>
                    System
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          {/* Newsletter */}
          <div className="flex items-center justify-between flex-wrap gap-2 rounded-lg shadow-md shadow-background p-1 md:p-2">
            <div className="flex flex-col gap-1">
              <p className="font-semibold xl:text-xl md:text-lg">Newsletter</p>
              <span className="md:text-base text-sm opacity-70">
                You can stay informed about the latest changes or announcements.
              </span>
            </div>
            <div className="lg:w-1/2 w-full flex items-center gap-1">
              <Input type="email" placeholder="Email" />
              <Button>enable</Button>
            </div>
          </div>
          {/* Date type */}
          <div className="flex items-center justify-between flex-wrap gap-2 rounded-lg shadow-md shadow-background p-1 md:p-2">
            <div className="flex flex-col gap-1">
              <p className="font-semibold xl:text-xl md:text-lg">Date Type</p>
              <span className="md:text-base text-sm opacity-70">
                Select calendar type
              </span>
            </div>
            <Select
              value={calendarType}
              onValueChange={(value: CalendarType) => setCalendarType(value)}
            >
              <SelectTrigger className="xl:w-1/4 lg:w-1/3 sm:w-1/2 w-full">
                <SelectValue placeholder="Select a Calendar" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="gregorian">Gregorian</SelectItem>
                  <SelectItem value="jalali">Jalali</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          {/* Color */}
          <div className="flex items-center justify-between flex-wrap gap-2 rounded-lg shadow-md shadow-background p-1 md:p-2">
            <div className="flex flex-col gap-1">
              <p className="font-semibold xl:text-xl md:text-lg">Color</p>
              <span className="md:text-base text-sm opacity-70">
                Choose the color of the program.
              </span>
            </div>
            <Select>
              <SelectTrigger className="xl:w-1/4 lg:w-1/3 sm:w-1/2 w-full">
                <SelectValue placeholder="Select a Color" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="blue" className="text-chart-1">
                    blue
                  </SelectItem>
                  <SelectItem value="green" className="text-chart-2">
                    green
                  </SelectItem>
                  <SelectItem value="orange" className="text-chart-3">
                    orange
                  </SelectItem>
                  <SelectItem value="purple" className="text-chart-4">
                    purple
                  </SelectItem>
                  <SelectItem value="red" className="text-chart-5">
                    red
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>
        {/* footer */}
        <div className="w-full py-3 flex items-center lg:justify-around justify-between flex-wrap gap-2">
          {/* Buttons */}
          <ul className="flex items-center gap-2 text-sm flex-wrap">
            <li className="hover:underline opacity-80 hover:opacity-100 cursor-pointer relative pr-2">
              Terms of Service
              <span className="absolute top-0 right-0 transform w-[1px] h-full bg-accent-foreground/40"></span>
            </li>
            <li className="hover:underline opacity-80 hover:opacity-100 cursor-pointer relative pr-2">
              Privacy Policy
              <span className="absolute top-0 right-0 transform w-[1px] h-full bg-accent-foreground/40"></span>
            </li>
            <li className="hover:underline opacity-80 hover:opacity-100 cursor-pointer relative pr-2">
              Cookie Policy
              <span className="absolute top-0 right-0 transform w-[1px] h-full bg-accent-foreground/40"></span>
            </li>
            <li className="hover:underline opacity-80 hover:opacity-100 cursor-pointer relative pr-2 flex items-center gap-1">
              more
              <span className="mb-1">...</span>
            </li>
          </ul>
          {/* Copyright */}
          <div className="flex flex-col gap-1.5 opacity-70 text-sm">
            <div className="flex items-center gap-0.5">
              <Copyright size={16} />
              <p>All rights reserved.</p>
            </div>
            <div className="flex items-center gap-0.5">
              <p>Design and development with❤️by</p>
              <Link href="https://resume-soufi.vercel.app" target="_blank" className="text-chart-2">
                Mehran soufi
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
