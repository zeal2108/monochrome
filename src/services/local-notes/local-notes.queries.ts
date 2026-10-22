"use client";

import { localNoteDb } from "@/lib/local.db";
import {
  localNoteIdSchema,
  localNoteInputSchema,
  localNoteUpdateSchema,
  type LocalNoteType,
  type LocalNoteUpdateType,
} from "./local-notes.types";

export const LOCAL_NOTES_LIMIT_BYTES = 50 * 1024 * 1024;
let legacyStorageChecked = false;

function discardLegacyLocalNotes(): void {
  if (legacyStorageChecked || typeof window === "undefined") return;
  legacyStorageChecked = true;

  try {
    window.localStorage.removeItem("monochrome:local-notes");
  } catch {
    // Browsers that block localStorage should still allow IndexedDB notes.
  }
}

export class LocalNotesQuotaError extends Error {
  constructor(
    readonly usedBytes: number,
    readonly proposedBytes: number,
    readonly limitBytes = LOCAL_NOTES_LIMIT_BYTES,
  ) {
    super("Local notes would exceed the 50 MiB limit");
    this.name = "LocalNotesQuotaError";
  }
}

function collectionSizeInBytes(notes: LocalNoteType[]): number {
  return new TextEncoder().encode(JSON.stringify(notes)).length;
}

function assertWithinLocalLimit(
  currentNotes: LocalNoteType[],
  proposedNotes: LocalNoteType[],
): void {
  const usedBytes = collectionSizeInBytes(currentNotes);
  const proposedBytes = collectionSizeInBytes(proposedNotes);

  if (proposedBytes > LOCAL_NOTES_LIMIT_BYTES) {
    throw new LocalNotesQuotaError(usedBytes, proposedBytes);
  }
}

export async function createLocalNote(
  input: unknown,
): Promise<LocalNoteType> {
  discardLegacyLocalNotes();
  const { title, content } = localNoteInputSchema.parse(input);
  const now = new Date();

  const note: LocalNoteType = {
    id: crypto.randomUUID(),
    title,
    content,
    createdAt: now,
    updatedAt: now,
  };

  await localNoteDb.transaction("rw", localNoteDb.localNotes, async () => {
    const existingNotes = await localNoteDb.localNotes.toArray();
    assertWithinLocalLimit(existingNotes, [...existingNotes, note]);
    await localNoteDb.localNotes.add(note);
  });
  return note;
}

export async function listLocalNotes(): Promise<LocalNoteType[]> {
  discardLegacyLocalNotes();
  return localNoteDb.localNotes.orderBy("updatedAt").reverse().toArray();
}

export async function getLocalNote(
  id: string,
): Promise<LocalNoteType | undefined> {
  discardLegacyLocalNotes();
  const localNoteId = localNoteIdSchema.parse(id);

  return localNoteDb.localNotes.get(localNoteId);
}

export async function updateLocalNote(
  id: string,
  input: LocalNoteUpdateType,
): Promise<LocalNoteType> {
  discardLegacyLocalNotes();
  const localNoteId = localNoteIdSchema.parse(id);
  const changes = localNoteUpdateSchema.parse(input);
  return localNoteDb.transaction("rw", localNoteDb.localNotes, async () => {
    const existingNote = await localNoteDb.localNotes.get(localNoteId);

    if (!existingNote) {
      throw new Error("Local note not found");
    }

    const updatedNote: LocalNoteType = {
      ...existingNote,
      ...changes,
      updatedAt: new Date(),
    };
    const existingNotes = await localNoteDb.localNotes.toArray();
    const proposedNotes = existingNotes.map((note) =>
      note.id === localNoteId ? updatedNote : note,
    );
    assertWithinLocalLimit(existingNotes, proposedNotes);
    await localNoteDb.localNotes.put(updatedNote);
    return updatedNote;
  });
}

export async function deleteLocalNote(id: string): Promise<void> {
  discardLegacyLocalNotes();
  const localNoteId = localNoteIdSchema.parse(id);

  await localNoteDb.localNotes.delete(localNoteId);
}
