import { Schema } from "mongoose";

import { connectDB } from "../../lib/db";
import { Note, NoteModel } from "../../models/Note";
import { User } from "../../models/User";
import { FetchedNote } from "./note.types";

export async function createNote(data: NoteModel): Promise<FetchedNote> {
  await connectDB();
  return await Note.create(data);
}

export async function getAllNotesQuery(): Promise<FetchedNote[]> {
  await connectDB();
  return await Note.find().lean();
}

export async function getNoteById(id: Schema.Types.ObjectId) {
  await connectDB();
  const note = await Note.findById(id).lean();

  if (!note) throw new Error("note with this id does not exist");

  return note;
}
