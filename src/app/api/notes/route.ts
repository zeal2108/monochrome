import { NextRequest, NextResponse } from "next/server";
import { createNote } from "@/services/notes/note.queries";
import { getUserIdFromRequest } from "@/services/auth/auth.service";

export async function GET() {
  return NextResponse.json({ message: "hello from api" });
}

export async function POST(req: NextRequest) {
  const requestBody = await req.json();
  const { title, content } = requestBody;

  if (!title || !content) {
    return NextResponse.json(
      { success: false, error: "Title and content required" },
      { status: 400 },
    );
  }

  const userId = getUserIdFromRequest(req);

  if (!userId) {
    return NextResponse.json(
      { success: false, error: "Not Authenticated" },
      { status: 400 },
    );
  }

  const note = await createNote({ title, content, createdBy: userId });
  if (note) {
    return NextResponse.json({ success: true, data: note }, { status: 201 });
  }
}
