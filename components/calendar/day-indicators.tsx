import { cn } from "@/lib/utils";

interface DayIndicatorsProps {
  isHoliday: boolean;
  isObservance: boolean;
  hasNote: boolean;
}

export function DayIndicators({ isHoliday, isObservance, hasNote }: DayIndicatorsProps) {
  if (!isHoliday && !isObservance && !hasNote) return null;

  return (
    <div className="flex gap-1 items-center justify-center mt-0.5">
      {isHoliday && (
        <span className={cn("w-1.5 h-1.5 rounded-full bg-red-400 shrink-0")} />
      )}
      {isObservance && (
        <span className={cn("w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0")} />
      )}
      {hasNote && (
        <span className={cn("w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0")} />
      )}
    </div>
  );
}
