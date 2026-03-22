"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { HolidayBadge } from "@/components/holidays/holiday-badge";
import { NoteEditor } from "./note-editor";
import { useIsMobile } from "@/hooks/use-mobile";
import { formatDisplayDate } from "@/lib/calendar/calendar-utils";
import { getHolidaysForDate } from "@/lib/holidays";
import type { NoteData } from "@/lib/calendar/types";

interface NoteSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedDate: string | null;
  note: NoteData | undefined;
  onSaveNote: (date: string, content: string, noteId: string | null) => Promise<void>;
  onDeleteNote: (noteId: string) => Promise<void>;
}

export function NoteSheet({
  open,
  onOpenChange,
  selectedDate,
  note,
  onSaveNote,
  onDeleteNote,
}: NoteSheetProps) {
  const isMobile = useIsMobile();

  if (!selectedDate) return null;

  const [year, month, day] = selectedDate.split("-").map(Number);
  const holidays = getHolidaysForDate(year, month, day);

  const handleSave = async (content: string) => {
    await onSaveNote(selectedDate, content, note?.id ?? null);
  };

  const handleDelete = async () => {
    if (note?.id) {
      await onDeleteNote(note.id);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side={isMobile ? "bottom" : "right"}>
        {/* Bottom sheet drag handle on mobile */}
        {isMobile && (
          <div className="flex justify-center pt-2 pb-1">
            <div className="w-10 h-1 rounded-full bg-white/20" />
          </div>
        )}

        <SheetHeader>
          <SheetTitle>{formatDisplayDate(selectedDate)}</SheetTitle>
          <SheetDescription className="sr-only">
            View holidays and manage notes for {formatDisplayDate(selectedDate)}
          </SheetDescription>
        </SheetHeader>

        <div className="px-6 py-5 space-y-6 overflow-y-auto flex-1">
          {/* Holidays section */}
          {holidays.length > 0 && (
            <div className="space-y-2">
              {holidays.map((h, i) => (
                <HolidayBadge key={`${h.name}-${i}`} holiday={h} />
              ))}
            </div>
          )}

          {/* Note editor */}
          <NoteEditor
            key={selectedDate}
            initialContent={note?.content ?? ""}
            noteId={note?.id ?? null}
            onSave={handleSave}
            onDelete={handleDelete}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
