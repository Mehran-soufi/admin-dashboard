"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { DateRange as ReactDayPickerDateRange } from "react-day-picker"

// Define custom type to avoid naming collision
interface CustomDateRange {
  from: Date | undefined
  to: Date | undefined
}

export function DateRangePicker() {
  const [open, setOpen] = React.useState(false)
  const [range, setRange] = React.useState<CustomDateRange>({ from: undefined, to: undefined })

  // Get today's date for disabling future dates
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // Format the date range for display
  const formatDateRange = () => {
    if (!range.from && !range.to) {
      const sevenDaysAgo = new Date()
      sevenDaysAgo.setDate(today.getDate() - 7)
      return `${today.toLocaleDateString()} - ${sevenDaysAgo.toLocaleDateString()}`
    }
    if (range.from && !range.to) return range.from.toLocaleDateString()
    if (range.from && range.to) 
      return `${range.from.toLocaleDateString()} - ${range.to.toLocaleDateString()}`
    return "Select date range"
  }

  // Handle select event
  const handleSelect = (
    range: ReactDayPickerDateRange | undefined,
    _selectedDay: Date,
    _activeModifiers: any,
    _e: React.SyntheticEvent
  ) => {
    // Explicitly map to CustomDateRange to avoid type mismatch
    const newRange: CustomDateRange = {
      from: range?.from ?? undefined,
      to: range?.to ?? undefined
    }
    setRange(newRange)
    if (newRange.from && newRange.to) {
      setOpen(false)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id="date"
            className="font-normal"
          >
            {formatDateRange()}
            <ChevronDownIcon />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="range"
            selected={range}
            onSelect={handleSelect}
            disabled={(date) => date > today}
            captionLayout="dropdown"
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}