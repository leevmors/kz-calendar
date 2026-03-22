"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Save, Trash2 } from "lucide-react";

interface NoteEditorProps {
  initialContent: string;
  noteId: string | null;
  onSave: (content: string) => Promise<void>;
  onDelete: () => Promise<void>;
}

export function NoteEditor({ initialContent, noteId, onSave, onDelete }: NoteEditorProps) {
  const [content, setContent] = useState(initialContent);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleSave = async () => {
    const trimmed = content.trim();
    if (!trimmed) return;
    setIsSaving(true);
    try {
      await onSave(trimmed);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete();
      setContent("");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-3">
      <label className="text-xs font-semibold uppercase tracking-wider text-white/40">
        Personal Note
      </label>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Add a note for this day..."
        maxLength={500}
        className="w-full min-h-[140px] bg-black/30 border border-white/10 rounded-xl text-sm text-white/90 p-3.5
          placeholder:text-white/25 resize-none
          focus:outline-none focus:border-kz-gold/40 focus:ring-1 focus:ring-kz-gold/20
          transition-colors"
      />

      <div className="flex items-center justify-between">
        <span className="text-xs text-white/30">{content.length} / 500</span>
        <div className="flex gap-2">
          {noteId && (
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              <Trash2 className="h-3.5 w-3.5 mr-1.5" />
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          )}
          <Button
            size="sm"
            onClick={handleSave}
            disabled={isSaving || !content.trim()}
          >
            <Save className="h-3.5 w-3.5 mr-1.5" />
            {isSaving ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>
    </div>
  );
}
