import { NextResponse } from "next/server";
import { z } from "zod";
import { updateNote, deleteNote } from "@/lib/notes/notes-repository";

const updateSchema = z.object({
  content: z.string().min(1).max(5000),
});

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const parsed = updateSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const note = await updateNote(id, parsed.data.content);
    return NextResponse.json(note);
  } catch {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    await deleteNote(id);
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }
}
