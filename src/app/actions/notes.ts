"use server";
import {
  type ActionSuccessResponseType,
  ActionErrorResponseType,
} from "./types/action.response";
import type { CloudNote } from "@/services/notes/note.types";
import { cookies } from "next/headers";
import { verifyToken } from "@/services/auth/auth.service";
import { createNote } from "@/services/notes/note.queries";
import { CreateNoteInput } from "./types/notes.input";

export async function createNoteAction(
  data: CreateNoteInput,
): Promise<ActionSuccessResponseType<CloudNote> | ActionErrorResponseType> {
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
