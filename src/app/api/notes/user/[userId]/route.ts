import { NextRequest, NextResponse } from "next/server";
import { getNotesByUserId } from "@/services/notes/note.queries";

export async function GET(
  _req: NextRequest, // _req to highlight explicitly unused
  { params }: { params: Promise<{ userId: string }> },
) {
  const { userId } = await params;
  const result = await getNotesByUserId(userId);

  if (!result) {
    return NextResponse.json(
      { success: false, error: { message: "Failed to fetch notes" } },
      { status: 400 },
    );
  }

  return NextResponse.json({ success: true, data: result }, { status: 200 });
}
