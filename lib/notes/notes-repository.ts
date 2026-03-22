import { prisma } from "@/lib/prisma";
import type { Note } from "@/app/generated/prisma/client";

export async function getNotesByMonth(month: string): Promise<Note[]> {
  return prisma.note.findMany({
    where: { date: { startsWith: month } },
    orderBy: { date: "asc" },
  });
}

export async function createNote(date: string, content: string): Promise<Note> {
  return prisma.note.create({
    data: { date, content },
  });
}

export async function updateNote(id: string, content: string): Promise<Note> {
  return prisma.note.update({
    where: { id },
    data: { content },
  });
}

export async function deleteNote(id: string): Promise<void> {
  await prisma.note.delete({ where: { id } });
}
