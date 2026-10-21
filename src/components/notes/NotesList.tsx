import React from "react";
import Link from "next/link";
import { Schema } from "mongoose";

// import { getAllNotes } from "@/app/actions/notes";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

type Note = {
  _id: Schema.Types.ObjectId;
  title: string;
  content: string;
  createdAt?: string;
};

export default async function NotesList() {
  // const res = await getAllNotes();

  // if (!res.success) {
  //   return (
  //     <div className="rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">
  //       {res.error?.message || "Could not load notes."}
  //     </div>
  //   );
  // }

  // const notes: Note[] = res.data || [];

  // if (notes.length === 0) {
  //   return (
  //     <div className="rounded-xl border border-border/20 bg-card/5 px-6 py-10 text-center text-sm text-muted-foreground">
  //       No notes yet. Create one from the editor.
  //     </div>
  //   );
  // }

  return <div className="grid gap-6"></div>;
}
