"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

type Note = {
  _id: string;
  title: string;
  content?: string;
  createdAt?: string;
};

export default function UserNotesClient({ userId }: { userId: string }) {
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) return;

    const fetchNotes = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `/api/notes/user/${encodeURIComponent(userId)}`,
        );
        const json = await res.json();
        if (!res.ok || !json.success) {
          setError(json.error?.message || "Could not load notes.");
          setNotes([]);
        } else {
          setNotes(json.data || []);
        }
      } catch (e) {
        setError("Could not load notes.");
        setNotes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, [userId]);

  if (loading) {
    return (
      <div className="rounded-xl border border-border/20 bg-card/5 px-6 py-10 text-center text-sm text-muted-foreground">
        Loading notes...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">
        {error}
      </div>
    );
  }

  if (!notes || notes.length === 0) {
    return (
      <div className="rounded-xl border border-border/20 bg-card/5 px-6 py-10 text-center text-sm text-muted-foreground">
        No notes yet.
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {notes.map((note) => (
        <Card key={note._id}>
          <CardHeader>
            <CardTitle>{note.title}</CardTitle>
            <CardDescription>
              {note.content ? note.content.slice(0, 200) : "No content"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href={`/notes/view/${encodeURIComponent(note._id)}`}>
              View
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
