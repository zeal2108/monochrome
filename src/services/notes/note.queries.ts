import { Schema } from "mongoose";

import { connectDB } from "../../lib/db";
import { Note, NoteModel } from "../../models/Note";
import { User } from "../../models/User";
import { FetchedNote } from "./note.types";

export async function createNote(data: NoteModel): Promise<FetchedNote> {
  await connectDB();
  const note = await Note.create(data);
  const returnObj = note.toObject();
  return { ...returnObj, _id: returnObj._id.toString() };
}

export async function getAllNotesQuery(): Promise<FetchedNote[]> {
  await connectDB();
  return await Note.find().lean();
}

export async function getNotesByUserId(
  userId: Schema.Types.ObjectId | string,
): Promise<FetchedNote[]> {
  await connectDB();
  return await Note.find({ createdBy: userId }).lean();
}

export async function getNoteById(
  id: Schema.Types.ObjectId | string,
): Promise<FetchedNote> {
  await connectDB();
  const note = await Note.findById(id).lean();

  if (!note) throw new Error("note with this id does not exist");

  return note;
}
