"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MONTH_NAMES } from "@/lib/calendar/calendar-utils";

interface CalendarHeaderProps {
  year: number;
  month: number; // 1-based
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
}

export function CalendarHeader({
  year,
  month,
  onPrevMonth,
  onNextMonth,
  onToday,
}: CalendarHeaderProps) {
  return (
    <header className="flex items-center justify-between mb-6">
      <Button variant="ghost" size="icon" onClick={onPrevMonth} aria-label="Previous month">
        <ChevronLeft className="h-5 w-5" />
      </Button>

      <div className="flex flex-col items-center gap-1">
        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          {MONTH_NAMES[month - 1]} {year}
        </h1>
        <Button variant="outline" size="sm" onClick={onToday} className="text-xs h-6 px-3">
          Today
        </Button>
      </div>

      <Button variant="ghost" size="icon" onClick={onNextMonth} aria-label="Next month">
        <ChevronRight className="h-5 w-5" />
      </Button>
    </header>
  );
}
