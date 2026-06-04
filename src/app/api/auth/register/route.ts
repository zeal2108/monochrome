import { NextResponse } from "next/server";
import { registerUser } from "@/app/actions/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { username, email, password } = body;

    const res = await registerUser({ username, email, password });

    if (!res.success) {
      return NextResponse.json(
        { success: false, error: res.error },
        { status: 400 },
      );
    }

    return NextResponse.json({ success: true, data: res.data });
  } catch {
    return NextResponse.json(
      { success: false, error: { message: "Internal Server error" } },
      { status: 500 },
    );
  }
}
