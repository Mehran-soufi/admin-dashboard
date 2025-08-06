'use client';

import { createContext, useContext, useEffect, useState } from "react";

export type CalendarType = "gregorian" | "jalali";

interface CalendarContextType {
  calendarType: CalendarType;
  setCalendarType: (type: CalendarType) => void;
}

const CalendarContext = createContext<CalendarContextType | null>(null);

export const CalendarProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [calendarType, setCalendarTypeState] = useState<CalendarType>("gregorian");

  useEffect(() => {
    const storedType = localStorage.getItem("calendarType") as CalendarType;
    if (storedType  === "gregorian" || storedType === "jalali") {
      setCalendarTypeState(storedType);
    }
  }, []);

  const setCalendarType = (type: CalendarType) => {
    setCalendarTypeState(type);
    localStorage.setItem("calendarType", type);
  };

  return (
    <CalendarContext.Provider value={{ calendarType, setCalendarType }}>
      {children}
    </CalendarContext.Provider>
  );
};

export const useCalendar = () => {
  const context = useContext(CalendarContext);
  if (!context) {
    throw new Error("useCalendar must be used within a CalendarProvider");
  }
  return context;
};
