import type { CalendarDay } from "./types";

export function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatDisplayDate(dateKey: string): string {
  const [year, month, day] = dateKey.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function buildCalendarDays(year: number, month: number): CalendarDay[] {
  const today = new Date();
  const todayKey = formatDateKey(today);

  // month is 1-based
  const firstDay = new Date(year, month - 1, 1);
  const daysInMonth = new Date(year, month, 0).getDate();

  // Monday-first: convert Sunday(0) → 6, Monday(1) → 0, etc.
  const startOffset = (firstDay.getDay() + 6) % 7;

  // Previous month padding
  const prevMonthDays = new Date(year, month - 1, 0).getDate();
  const prefix: CalendarDay[] = Array.from({ length: startOffset }, (_, i) => {
    const d = prevMonthDays - startOffset + i + 1;
    const date = new Date(year, month - 2, d);
    const dateKey = formatDateKey(date);
    return {
      date,
      day: d,
      dateKey,
      isCurrentMonth: false,
      isToday: dateKey === todayKey,
      isWeekend: date.getDay() === 0 || date.getDay() === 6,
    };
  });

  // Current month days
  const current: CalendarDay[] = Array.from({ length: daysInMonth }, (_, i) => {
    const d = i + 1;
    const date = new Date(year, month - 1, d);
    const dateKey = formatDateKey(date);
    return {
      date,
      day: d,
      dateKey,
      isCurrentMonth: true,
      isToday: dateKey === todayKey,
      isWeekend: date.getDay() === 0 || date.getDay() === 6,
    };
  });

  // Suffix to complete grid rows
  const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;
  const suffixCount = totalCells - startOffset - daysInMonth;
  const suffix: CalendarDay[] = Array.from({ length: suffixCount }, (_, i) => {
    const d = i + 1;
    const date = new Date(year, month, d);
    const dateKey = formatDateKey(date);
    return {
      date,
      day: d,
      dateKey,
      isCurrentMonth: false,
      isToday: dateKey === todayKey,
      isWeekend: date.getDay() === 0 || date.getDay() === 6,
    };
  });

  return [...prefix, ...current, ...suffix];
}

export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

export const WEEKDAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
