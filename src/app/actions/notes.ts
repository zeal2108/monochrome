"use server";
import { connectDB } from "@/lib/db";
import { Note, NoteModel } from "@/models/Note";
import { getAllNotesQuery } from "@/services/notes/note.queries";
import {
  type ActionSuccessResponseType,
  ActionErrorResponseType,
} from "./types/action.response";

export async function getAllNotes(): Promise<
  ActionSuccessResponseType<NoteModel[]> | ActionErrorResponseType
> {
  try {
    const notes = await getAllNotesQuery();

    return {
      success: true,
      data: notes,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      error: { message: "could not fetch notes" },
    };
  }
}
