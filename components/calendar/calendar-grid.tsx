"use client";

import { WEEKDAY_LABELS, buildCalendarDays } from "@/lib/calendar/calendar-utils";
import { getHolidaysForDate } from "@/lib/holidays";
import type { NoteData } from "@/lib/calendar/types";
import { DayCell } from "./day-cell";

interface CalendarGridProps {
  year: number;
  month: number; // 1-based
  notesMap: Map<string, NoteData>;
  selectedDate: string | null;
  onSelectDate: (dateKey: string) => void;
}

export function CalendarGrid({
  year,
  month,
  notesMap,
  selectedDate,
  onSelectDate,
}: CalendarGridProps) {
  const days = buildCalendarDays(year, month);

  return (
    <div>
      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {WEEKDAY_LABELS.map((label, i) => (
          <div
            key={label}
            className={`text-center text-xs font-semibold uppercase tracking-wider py-2 ${
              i >= 5 ? "text-red-400/60" : "text-white/40"
            }`}
          >
            {label}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((calDay) => {
          const [y, m, d] = calDay.dateKey.split("-").map(Number);
          const holidays = getHolidaysForDate(y, m, d);
          const hasNote = notesMap.has(calDay.dateKey);

          return (
            <DayCell
              key={calDay.dateKey}
              calendarDay={calDay}
              holidays={holidays}
              hasNote={hasNote}
              isSelected={calDay.dateKey === selectedDate}
              onClick={() => onSelectDate(calDay.dateKey)}
            />
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex gap-5 justify-center mt-5 pt-4 border-t border-white/10">
        <span className="flex items-center gap-1.5 text-xs text-white/40">
          <span className="w-2 h-2 rounded-full bg-red-400" /> Holiday
        </span>
        <span className="flex items-center gap-1.5 text-xs text-white/40">
          <span className="w-2 h-2 rounded-full bg-blue-400" /> Observance
        </span>
        <span className="flex items-center gap-1.5 text-xs text-white/40">
          <span className="w-2 h-2 rounded-full bg-emerald-400" /> Note
        </span>
      </div>
    </div>
  );
}
