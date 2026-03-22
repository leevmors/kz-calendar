"use client";

import { cn } from "@/lib/utils";
import type { CalendarDay, HolidayEntry } from "@/lib/calendar/types";
import { DayIndicators } from "./day-indicators";

interface DayCellProps {
  calendarDay: CalendarDay;
  holidays: HolidayEntry[];
  hasNote: boolean;
  isSelected: boolean;
  onClick: () => void;
}

export function DayCell({ calendarDay, holidays, hasNote, isSelected, onClick }: DayCellProps) {
  const { day, isCurrentMonth, isToday, isWeekend } = calendarDay;
  const isHoliday = holidays.some((h) => h.type === "public_holiday");
  const isObservance = holidays.some((h) => h.type === "observance");
  const holidayName = holidays.find((h) => h.type === "public_holiday")?.name;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!isCurrentMonth}
      className={cn(
        "relative flex flex-col items-center justify-start p-1 sm:p-1.5 lg:p-2",
        "min-h-[60px] sm:min-h-[80px] lg:min-h-[100px]",
        "rounded-lg transition-all duration-150 text-left",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kz-gold focus-visible:ring-inset",
        isCurrentMonth
          ? "cursor-pointer hover:bg-white/8"
          : "opacity-30 cursor-default",
        isToday && "ring-2 ring-inset ring-kz-gold/60 bg-kz-gold/8",
        isSelected && isCurrentMonth && "bg-white/12 ring-2 ring-inset ring-white/30",
        isHoliday && isCurrentMonth && "bg-red-500/6",
        isWeekend && isCurrentMonth && !isHoliday && "bg-white/3",
      )}
    >
      <span
        className={cn(
          "text-sm sm:text-base font-medium w-7 h-7 flex items-center justify-center rounded-full transition-all",
          isToday && "bg-kz-gold text-kz-navy font-bold shadow-md shadow-kz-gold/30",
          isHoliday && !isToday && "text-red-400",
          isWeekend && !isHoliday && !isToday && "text-white/50",
          !isWeekend && !isHoliday && !isToday && "text-white/90",
        )}
      >
        {day}
      </span>

      <DayIndicators isHoliday={isHoliday} isObservance={isObservance} hasNote={hasNote} />

      {holidayName && isCurrentMonth && (
        <span className="hidden sm:block text-[10px] leading-tight text-red-400/80 mt-1 w-full text-center truncate px-0.5">
          {holidayName}
        </span>
      )}
    </button>
  );
}
