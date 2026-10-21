"use client";

import Dexie, { type Table } from "dexie";
import type { LocalNoteType } from "@/services/local-notes/local-notes.types";

class LocalNotesStore extends Dexie {
  localNotes!: Table<LocalNoteType, string>;

  constructor() {
    super("monochrome-notes");

    this.version(1).stores({
      localNotes: "id, updatedAt",
    });
  }
}

export const localNoteDb = new LocalNotesStore();
