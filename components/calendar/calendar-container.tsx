"use client";

import { useState, useCallback } from "react";
import { CalendarHeader } from "./calendar-header";
import { CalendarGrid } from "./calendar-grid";
import { NoteSheet } from "@/components/notes/note-sheet";
import { useNotes } from "@/hooks/use-notes";
import { formatDateKey } from "@/lib/calendar/calendar-utils";
import { toast } from "sonner";

export function CalendarContainer() {
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth() + 1); // 1-based
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const { notesMap, createNote, updateNote, deleteNote } = useNotes(currentYear, currentMonth);

  const navigateMonth = useCallback((delta: number) => {
    setCurrentMonth((prev) => {
      let newMonth = prev + delta;
      if (newMonth > 12) {
        setCurrentYear((y) => y + 1);
        return 1;
      }
      if (newMonth < 1) {
        setCurrentYear((y) => y - 1);
        return 12;
      }
      return newMonth;
    });
    setSheetOpen(false);
    setSelectedDate(null);
  }, []);

  const goToToday = useCallback(() => {
    const now = new Date();
    setCurrentYear(now.getFullYear());
    setCurrentMonth(now.getMonth() + 1);
    const todayKey = formatDateKey(now);
    setSelectedDate(todayKey);
    setSheetOpen(true);
  }, []);

  const handleSelectDate = useCallback((dateKey: string) => {
    setSelectedDate(dateKey);
    setSheetOpen(true);
  }, []);

  const handleSaveNote = useCallback(
    async (date: string, content: string, noteId: string | null) => {
      if (noteId) {
        await updateNote(noteId, content);
        toast.success("Note updated");
      } else {
        await createNote(date, content);
        toast.success("Note saved");
      }
    },
    [createNote, updateNote]
  );

  const handleDeleteNote = useCallback(
    async (noteId: string) => {
      await deleteNote(noteId);
      toast.success("Note deleted");
    },
    [deleteNote]
  );

  return (
    <>
      <div className="w-full max-w-[640px] bg-white/[0.06] backdrop-blur-2xl border border-white/[0.12] rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8">
        <CalendarHeader
          year={currentYear}
          month={currentMonth}
          onPrevMonth={() => navigateMonth(-1)}
          onNextMonth={() => navigateMonth(1)}
          onToday={goToToday}
        />
        <CalendarGrid
          year={currentYear}
          month={currentMonth}
          notesMap={notesMap}
          selectedDate={selectedDate}
          onSelectDate={handleSelectDate}
        />
      </div>

      <NoteSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        selectedDate={selectedDate}
        note={selectedDate ? notesMap.get(selectedDate) : undefined}
        onSaveNote={handleSaveNote}
        onDeleteNote={handleDeleteNote}
      />
    </>
  );
}
