import { NoteModel } from "@/models/Note";

export type CreateNoteInput = Omit<NoteModel, "createdBy">;
``