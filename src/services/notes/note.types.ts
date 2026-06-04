import { NoteModel } from "@/models/Note";
import { Schema } from "mongoose";

export type FetchedNote = NoteModel & {
  _id: Schema.Types.ObjectId;
};
