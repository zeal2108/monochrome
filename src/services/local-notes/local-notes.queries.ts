"use client";

import { localNoteDb } from "@/lib/local.db";
import {
  localNoteIdSchema,
  localNoteInputSchema,
  localNoteUpdateSchema,
  type LocalNoteType,
  LocalNoteUpdateType
} from "./local-notes.types";

export async function createLocalNote(
  input: unknown,
): Promise<LocalNoteType> {
  const { title, content } = localNoteInputSchema.parse(input);
  const now = new Date();

  const note: LocalNoteType = {
    id: crypto.randomUUID(),
    title,
    content,
    createdAt: now,
    updatedAt: now,
  };

  await localNoteDb.localNotes.add(note);
  return note;
}

export async function listLocalNotes(): Promise<LocalNoteType[]> {
  return localNoteDb.localNotes.orderBy("updatedAt").reverse().toArray();
}

export async function getLocalNote(
  id: string,
): Promise<LocalNoteType | undefined> {
  const localNoteId = localNoteIdSchema.parse(id);

  return localNoteDb.localNotes.get(localNoteId);
}

export async function updateLocalNote(
  id: string,
  input: LocalNoteUpdateType,
): Promise<LocalNoteType> {
  const localNoteId = localNoteIdSchema.parse(id);
  const changes = localNoteUpdateSchema.parse(input);
  const existingNote = await localNoteDb.localNotes.get(localNoteId);

  if (!existingNote) {
    throw new Error("Local note not found");
  }

  const updatedNote: LocalNoteType = {
    ...existingNote,
    ...changes,
    updatedAt: new Date(),
  };

  await localNoteDb.localNotes.put(updatedNote);
  return updatedNote;
}

export async function deleteLocalNote(id: string): Promise<void> {
  const localNoteId = localNoteIdSchema.parse(id);

  await localNoteDb.localNotes.delete(localNoteId);
}
