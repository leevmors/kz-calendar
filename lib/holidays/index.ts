import type { HolidayEntry } from "@/lib/calendar/types";
import { FIXED_HOLIDAYS } from "./fixed-holidays";
import { KURBAN_AIT_DATES } from "./kurban-ait";
import { OBSERVANCES } from "./observances";

export function getHolidaysForDate(year: number, month: number, day: number): HolidayEntry[] {
  const mm = String(month).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  const mmdd = `${mm}-${dd}`;

  const results: HolidayEntry[] = [];

  const fixed = FIXED_HOLIDAYS[mmdd];
  if (fixed) {
    results.push(fixed);
  }

  const kurbanMmdd = KURBAN_AIT_DATES[year];
  if (kurbanMmdd === mmdd) {
    results.push({
      name: "Kurban Ait",
      nameKz: "Құрбан айт",
      type: "public_holiday",
    });
  }

  const observance = OBSERVANCES[mmdd];
  if (observance) {
    results.push(observance);
  }

  return results;
}

export function getHolidaysForMonth(year: number, month: number): Map<string, HolidayEntry[]> {
  const daysInMonth = new Date(year, month, 0).getDate();
  const map = new Map<string, HolidayEntry[]>();

  for (let day = 1; day <= daysInMonth; day++) {
    const holidays = getHolidaysForDate(year, month, day);
    if (holidays.length > 0) {
      const dd = String(day).padStart(2, "0");
      const mm = String(month).padStart(2, "0");
      map.set(`${year}-${mm}-${dd}`, holidays);
    }
  }

  return map;
}
