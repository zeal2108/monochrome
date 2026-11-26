import mongoose, { Schema } from "mongoose";


export interface NoteModel {
  title: string;
  content: string;
  createdBy: string;
  revision: number;
}

const NoteSchema = new Schema<NoteModel>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
    },
    content: {
      type: String,
      required: true,
      validate: { validator: (value: string) => value.trim().length > 0, message: "Content is required" },
    },
    createdBy: {
      type: String,
      required: true,
      index: true
    },
    revision: { type: Number, required: true, default: 0, min: 0 },
  },
  { timestamps: true },
);

NoteSchema.index({ createdBy: 1, updatedAt: -1, _id: -1 });

export const Note = mongoose.models.Note || mongoose.model("Note", NoteSchema);
