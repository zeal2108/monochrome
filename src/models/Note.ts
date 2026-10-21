import mongoose, { Schema } from "mongoose";


export interface NoteModel {
  title: string;
  content: string;
  createdBy: string;
}

const NoteSchema = new Schema<NoteModel>(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
    },
    createdBy: {
      type: String,
      required: true,
      index: true
    },
  },
  { timestamps: true },
);

export const Note = mongoose.models.Note || mongoose.model("Note", NoteSchema);
