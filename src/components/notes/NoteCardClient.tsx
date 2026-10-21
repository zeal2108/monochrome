"use client";
import React from "react";
import Link from "next/link";
import { FetchedNote } from "@/services/notes/note.types";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

type Props = {
  note: FetchedNote & { createdAt?: string };
};

export default function NoteCardClient({ note }: Props) {
  return (
    <Card className="mx-auto">
      <CardHeader>
        <CardTitle>{note.title}</CardTitle>
        <CardDescription>
          {note.content ? note.content.slice(0, 200) : "No content"}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          {note.createdAt ? new Date(note.createdAt).toLocaleString() : ""}
        </p>
        <div className="prose max-w-none whitespace-pre-wrap">
          {note.content}
        </div>
      </CardContent>

      <CardFooter>
        <Link
          href="/notes"
          className="text-sm text-brand-periwinkle hover:underline"
        >
          ← Back to notes
        </Link>
      </CardFooter>
    </Card>
  );
}
