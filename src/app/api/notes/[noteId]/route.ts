import { NextRequest, NextResponse } from "next/server";
import { Types } from "mongoose";
import { auth } from "@/lib/auth";
import { getOwnedCloudNote, updateOwnedCloudNote, deleteOwnedCloudNote } from "@/services/notes/note.queries";
import { updateNoteSchema, deleteNoteSchema } from "@/services/notes/cloud.note.validation";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "no-store" };
const fail = (message: string, status: number) => NextResponse.json({ success: false, error: { message } }, { status, headers: noStore });
type Context = { params: Promise<{ noteId: string }> };

async function context(req: NextRequest, params: Context["params"]) {
  const session = await auth.api.getSession({ headers: req.headers });
  const { noteId } = await params;
  return { owner: session?.user.id, noteId };
}

export async function GET(req: NextRequest, { params }: Context) {
  try {
    const { owner, noteId } = await context(req, params);
    if (!owner) return fail("Not authenticated", 401);
    if (!Types.ObjectId.isValid(noteId)) return fail("Invalid note ID", 400);
    const note = await getOwnedCloudNote(owner, noteId);
    return note ? NextResponse.json({ success: true, data: note }, { headers: noStore }) : fail("Note not found", 404);
  } catch (error) { console.error("Failed to read cloud note", error); return fail("Failed to read note", 500); }
}

export async function PUT(req: NextRequest, { params }: Context) {
  try {
    const { owner, noteId } = await context(req, params);
    if (!owner) return fail("Not authenticated", 401);
    if (!Types.ObjectId.isValid(noteId)) return fail("Invalid note ID", 400);
    let body: unknown;
    try { body = await req.json(); } catch { return fail("Invalid JSON", 400); }
    const parsed = updateNoteSchema.safeParse(body);
    if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Invalid note", 400);
    const result = await updateOwnedCloudNote(owner, noteId, parsed.data.expectedRevision, parsed.data.title, parsed.data.content);
    if (result.kind === "missing") return fail("Note not found", 404);
    if (result.kind === "conflict") return fail("Note changed since you opened it", 409);
    return NextResponse.json({ success: true, data: result.note }, { headers: noStore });
  } catch (error) { console.error("Failed to update cloud note", error); return fail("Failed to update note", 500); }
}

export async function DELETE(req: NextRequest, { params }: Context) {
  try {
    const { owner, noteId } = await context(req, params);
    if (!owner) return fail("Not authenticated", 401);
    if (!Types.ObjectId.isValid(noteId)) return fail("Invalid note ID", 400);
    let body: unknown;
    try { body = await req.json(); } catch { return fail("Invalid JSON", 400); }
    const parsed = deleteNoteSchema.safeParse(body);
    if (!parsed.success) return fail("Invalid revision", 400);
    const result = await deleteOwnedCloudNote(owner, noteId, parsed.data.expectedRevision);
    if (result === "missing") return fail("Note not found", 404);
    if (result === "conflict") return fail("Note changed since you opened it", 409);
    return NextResponse.json({ success: true, data: { _id: noteId } }, { headers: noStore });
  } catch (error) { console.error("Failed to delete cloud note", error); return fail("Failed to delete note", 500); }
}
