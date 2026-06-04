import { NextResponse } from "next/server";
import { loginUser } from "@/app/actions/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    const res = await loginUser(email, password);

    if (!res.success) {
      return NextResponse.json(
        { success: false, error: res.error },
        { status: 400 },
      );
    }

    return NextResponse.json({ success: true, data: res.data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: { message: err?.message || "Server error" } },
      { status: 500 },
    );
  }
}
