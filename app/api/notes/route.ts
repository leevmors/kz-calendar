import { NextResponse } from "next/server";
import { z } from "zod";
import { getNotesByMonth, createNote } from "@/lib/notes/notes-repository";

const monthSchema = z.string().regex(/^\d{4}-\d{2}$/);
const createSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  content: z.string().min(1).max(5000),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const month = searchParams.get("month");

  const parsed = monthSchema.safeParse(month);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid month format. Use YYYY-MM." },
      { status: 400 }
    );
  }

  const notes = await getNotesByMonth(parsed.data);
  return NextResponse.json(notes);
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = createSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const note = await createNote(parsed.data.date, parsed.data.content);
  return NextResponse.json(note, { status: 201 });
}
