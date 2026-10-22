"use client";

import Link from "next/link";
import { HardDrive, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocalNotes } from "@/hooks/local-notes/use-local-notes";

export default function NotesList() {
  const { notes, isLoading } = useLocalNotes();

  return (
    <section aria-label="Local notes">
      <div className="mb-8 flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-periwinkle">
            NOTE LIBRARY
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold">Local notes</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            These notes stay in this browser and may be visible to anyone using this browser profile.
          </p>
        </div>
        <Button asChild>
          <Link href="/notes/newNote"><Plus aria-hidden="true" /> New note</Link>
        </Button>
      </div>

      {isLoading ? (
        <p role="status" className="rounded-xl border border-border bg-card px-6 py-10 text-center text-muted-foreground">Loading notes...</p>
      ) : notes.length === 0 ? (
        <div className="rounded-xl border border-border bg-card px-6 py-12 text-center">
          <HardDrive aria-hidden="true" className="mx-auto mb-4 size-8 text-brand-periwinkle" />
          <h3 className="font-display text-xl font-semibold">No local notes yet</h3>
          <p className="mt-2 text-sm text-muted-foreground">Write a note to start your library in this browser.</p>
          <Button asChild className="mt-6"><Link href="/notes/newNote">Create a note</Link></Button>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {notes.map((note) => (
            <li key={note.id}>
              <Card className="h-full transition-colors hover:border-primary/60">
                <CardHeader>
                  <CardTitle className="break-words">{note.title}</CardTitle>
                  <CardDescription className="line-clamp-3 break-words whitespace-pre-wrap">{note.content}</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between gap-3 text-sm">
                  <time dateTime={note.updatedAt.toISOString()} className="text-muted-foreground">Updated {note.updatedAt.toLocaleDateString()}</time>
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/notes/local/${encodeURIComponent(note.id)}`}>Open <span className="sr-only">{note.title}</span></Link>
                  </Button>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
