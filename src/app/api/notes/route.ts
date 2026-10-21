import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { createNote } from "@/services/notes/note.queries";
// import { getUserIdFromRequest } from "@/services/auth/auth.service";

const createNoteSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters"),
  content: z.string().trim().min(1, "Content is required"),
});

export async function GET() {
  return NextResponse.json({ message: "hello from api" });
}

export async function POST(req: NextRequest) {
  try {
    const requestBody = await req.json();
    const parsed = createNoteSchema.safeParse(requestBody);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            message:
              parsed.error.issues[0]?.message || "Invalid note details",
          },
        },
        { status: 400 },
      );
    }

    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session) {
      return NextResponse.json(
        { success: false, error: { message: "Not authenticated" } },
        { status: 401 },
      );
    }

    const note = await createNote({
      title: parsed.data.title,
      content: parsed.data.content,
      createdBy: session.user.id,
    });

    return NextResponse.json({ success: true, data: note }, { status: 201 });

    /* Legacy JWT ownership lookup:
    const userId = getUserIdFromRequest(req);

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Not Authenticated" },
        { status: 400 },
      );
    }
    */
  } catch (error) {
    console.error("Failed to create note", error);
    return NextResponse.json(
      { success: false, error: { message: "Failed to create note" } },
      { status: 500 },
    );
  }
}
