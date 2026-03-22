export type HolidayType = "public_holiday" | "observance";

export interface HolidayEntry {
  name: string;
  nameKz: string;
  type: HolidayType;
}

export interface CalendarDay {
  date: Date;
  day: number;
  dateKey: string; // "YYYY-MM-DD"
  isCurrentMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
}

export interface DayInfo {
  holidays: HolidayEntry[];
  isHoliday: boolean;
  isObservance: boolean;
  hasNote: boolean;
}

export interface NoteData {
  id: string;
  date: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}
