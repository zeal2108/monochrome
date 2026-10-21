import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const headers = new Headers(req.headers);
    headers.set("content-type", "application/json");
    headers.delete("content-length");

    // Delegate to Better Auth's email/password endpoint. Returning its response
    // unchanged is important: it includes the Better Auth session cookie.
    return auth.handler(
      new Request(new URL("/api/auth/sign-in/email", req.url), {
        method: "POST",
        headers,
        body: JSON.stringify({
          email: body.email,
          password: body.password,
        }),
      }),
    );

    /*
    const { email, password } = body;

    const res = await loginUser(email, password);

    if (!res.success) {
      return NextResponse.json(
        { success: false, error: res.error },
        { status: 400 },
      );
    }

    return NextResponse.json({ success: true, data: res.data });
    */
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: { message: err?.message || "Server error" } },
      { status: 500 },
    );
  }
}
