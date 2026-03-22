import { cn } from "@/lib/utils";
import type { HolidayEntry } from "@/lib/calendar/types";

interface HolidayBadgeProps {
  holiday: HolidayEntry;
}

export function HolidayBadge({ holiday }: HolidayBadgeProps) {
  const isHoliday = holiday.type === "public_holiday";

  return (
    <div
      className={cn(
        "flex items-start gap-2.5 p-3 rounded-lg",
        isHoliday ? "bg-red-500/10 border border-red-500/20" : "bg-blue-500/10 border border-blue-500/20"
      )}
    >
      <span
        className={cn(
          "w-2 h-2 rounded-full mt-1.5 shrink-0",
          isHoliday ? "bg-red-400" : "bg-blue-400"
        )}
      />
      <div>
        <p className={cn("text-sm font-medium", isHoliday ? "text-red-300" : "text-blue-300")}>
          {holiday.name}
        </p>
        <p className="text-xs text-white/40 mt-0.5">{holiday.nameKz}</p>
      </div>
    </div>
  );
}
