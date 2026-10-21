import { NextRequest, NextResponse } from "next/server";
import { getNoteById } from "@/services/notes/note.queries";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ noteId: string }> },
): Promise<NextResponse> {
  const { noteId } = await params;
  const result = await getNoteById(noteId);

  if (!result) {
    return NextResponse.json(
      { success: false, error: { message: "Failed to fetch note" } },
      { status: 400 },
    );
  }

  return NextResponse.json({ success: true, data: result }, { status: 200 });
}
