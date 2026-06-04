import React from "react";
import Link from "next/link";

import { getAllNotes } from "@/app/actions/notes";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

type Note = {
  _id?: string;
  title: string;
  content: string;
  createdAt?: string;
};

export default async function NotesList() {
  const res = await getAllNotes();

  if (!res.success) {
    return (
      <div className="rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">
        {res.error?.message || "Could not load notes."}
      </div>
    );
  }

  const notes: Note[] = res.data || [];

  if (notes.length === 0) {
    return (
      <div className="rounded-xl border border-border/20 bg-card/5 px-6 py-10 text-center text-sm text-muted-foreground">
        No notes yet. Create one from the editor.
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {notes.map((note) => (
        <Card key={note._id || note.title}>
          <CardHeader>
            <div>
              <CardTitle>{note.title || "Untitled"}</CardTitle>
              <CardDescription>
                {(note.createdAt &&
                  new Date(note.createdAt).toLocaleString()) ||
                  ""}
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent>
            <div className="prose max-w-none text-sm text-muted-foreground">
              {note.content?.slice(0, 400) || "—"}
            </div>
          </CardContent>

          <CardFooter>
            <div className="flex items-center justify-between w-full text-sm text-muted-foreground">
              <span>{(note.content || "").length} chars</span>
              <Link
                href={`/notes/${note._id || ""}`}
                className="text-primary hover:underline"
              >
                View
              </Link>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
