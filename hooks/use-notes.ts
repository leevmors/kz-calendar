"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import type { NoteData } from "@/lib/calendar/types";

export function useNotes(year: number, month: number) {
  const monthKey = `${year}-${String(month).padStart(2, "0")}`;
  const [notes, setNotes] = useState<NoteData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);

    fetch(`/api/notes?month=${monthKey}`, { signal: controller.signal })
      .then((res) => res.json())
      .then((data: NoteData[]) => {
        setNotes(data);
        setIsLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") setIsLoading(false);
      });

    return () => controller.abort();
  }, [monthKey]);

  const notesMap = useMemo(
    () => new Map(notes.map((n) => [n.date, n])),
    [notes]
  );

  const createNote = useCallback(async (date: string, content: string) => {
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date, content }),
    });
    const newNote: NoteData = await res.json();
    setNotes((prev) => [...prev, newNote]);
    return newNote;
  }, []);

  const updateNote = useCallback(async (id: string, content: string) => {
    const res = await fetch(`/api/notes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });
    const updated: NoteData = await res.json();
    setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)));
    return updated;
  }, []);

  const deleteNote = useCallback(async (id: string) => {
    await fetch(`/api/notes/${id}`, { method: "DELETE" });
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return { notes, notesMap, isLoading, createNote, updateNote, deleteNote };
}
