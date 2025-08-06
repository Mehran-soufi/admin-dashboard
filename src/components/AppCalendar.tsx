import React from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { useCalendar } from "@/context/CalendarProvider";
import jalaali from "jalaali-js";
import { ChevronDownIcon } from "lucide-react";

function toJalaliString(date: Date) {
  const { jy, jm, jd } = jalaali.toJalaali(date);
  return `${jy}/${jm.toString().padStart(2, "0")}/${jd
    .toString()
    .padStart(2, "0")}`;
}

export default function AppCalendar() {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState<Date | undefined>(undefined);
  const { calendarType } = useCalendar();

  const formattedDate =
    calendarType === "jalali"
      ? toJalaliString(date || new Date())
      : (date || new Date()).toLocaleDateString();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" id="date" className="font-normal">
          {formattedDate}
          <ChevronDownIcon />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto overflow-hidden p-0" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(date) => {
            setDate(date);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
