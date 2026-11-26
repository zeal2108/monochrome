import { NextRequest, NextResponse } from "next/server";
import { Types } from "mongoose";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { createCloudNote, listCloudNotes } from "@/services/notes/note.queries";
import { noteInputSchema } from "@/services/notes/cloud.note.validation";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "no-store" };
const fail = (message: string, status: number) => NextResponse.json({ success: false, error: { message } }, { status, headers: noStore });
const cursorSchema = z.object({ updatedAt: z.iso.datetime(), id: z.string().refine(Types.ObjectId.isValid) });

export async function GET(req: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: req.headers });
    if (!session) return fail("Not authenticated", 401);
    const raw = req.nextUrl.searchParams.get("cursor");
    let cursor: { updatedAt: Date; id: string } | undefined;
    if (raw) {
      const decoded = JSON.parse(Buffer.from(raw, "base64url").toString());
      const parsed = cursorSchema.safeParse(decoded);
      if (!parsed.success) return fail("Invalid cursor", 400);
      cursor = { updatedAt: new Date(parsed.data.updatedAt), id: parsed.data.id };
    }
    return NextResponse.json({ success: true, data: await listCloudNotes(session.user.id, cursor) }, { headers: noStore });
  } catch (error) {
    if (error instanceof SyntaxError) return fail("Invalid cursor", 400);
    console.error("Failed to list cloud notes", error);
    return fail("Failed to list notes", 500);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: req.headers });
    if (!session) return fail("Not authenticated", 401);
    let body: unknown;
    try { body = await req.json(); } catch { return fail("Invalid JSON", 400); }
    const parsed = noteInputSchema.safeParse(body);
    if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Invalid note", 400);
    const note = await createCloudNote(session.user.id, parsed.data.title, parsed.data.content);
    return NextResponse.json({ success: true, data: note }, { status: 201, headers: noStore });
  } catch (error) {
    console.error("Failed to create cloud note", error);
    return fail("Failed to create note", 500);
  }
}
