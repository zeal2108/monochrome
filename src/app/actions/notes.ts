"use server";
import { connectDB } from "@/lib/db";
import { Note, NoteModel } from "@/models/Note";
import {
  getAllNotesQuery,
  getNotesByUserId as getNotesByUserIdQuery,
} from "@/services/notes/note.queries";
import {
  type ActionSuccessResponseType,
  ActionErrorResponseType,
} from "./types/action.response";
import { FetchedNote } from "@/services/notes/note.types";
import { cookies } from "next/headers";
import { verifyToken } from "@/services/auth/auth.service";
import { createNote } from "@/services/notes/note.queries";
import { CreateNoteInput } from "./types/notes.input";

// export async function getAllNotes(): Promise<
//   ActionSuccessResponseType<FetchedNote[]> | ActionErrorResponseType
// > {
//   try {
//     const notes = await getAllNotesQuery();

//     return {
//       success: true,
//       data: notes,
//     };
//   } catch (error) {
//     console.log(error);
//     return {
//       success: false,
//       error: { message: "could not fetch notes" },
//     };
//   }
// }

// export async function getNotesByUserId(
//   userId: string,
// ): Promise<ActionSuccessResponseType<FetchedNote[]> | ActionErrorResponseType> {
//   try {
//     const notes = await getNotesByUserIdQuery(userId);

//     return {
//       success: true,
//       data: notes,
//     };
//   } catch (error) {
//     console.log(error);
//     return {
//       success: false,
//       error: { message: "could not fetch notes for user" },
//     };
//   }
// }

export async function createNoteAction(
  data: CreateNoteInput,
): Promise<ActionSuccessResponseType<FetchedNote> | ActionErrorResponseType> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return {
      success: false,
      error: { message: "user not authenticated" },
    };
  }

  const decoded = verifyToken(token);

  if (!decoded) {
    return {
      success: false,
      error: { message: "user not authenticated" },
    };
  }

  const note = await createNote({
    title: data.title,
    content: data.content,
    createdBy: decoded.id,
  });

  if (!note) {
    return {
      success: false,
      error: { message: "note creation failed" },
    };
  }

  return {
    success: true,
    data: note,
  };
}
