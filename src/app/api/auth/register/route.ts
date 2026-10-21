import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const headers = new Headers(req.headers);
    headers.set("content-type", "application/json");
    headers.delete("content-length");

    // The current form calls this field `username`; Better Auth's core email
    // registration endpoint requires `name`. UI and model changes come later.
    // Returning the original Better Auth response preserves its session cookie.
    return auth.handler(
      new Request(new URL("/api/auth/sign-up/email", req.url), {
        method: "POST",
        headers,
        body: JSON.stringify({
          name: body.username,
          email: body.email,
          password: body.password,
        }),
      }),
    );

    /*
    import { registerUser } from "@/app/actions/auth";
    import {
      createUserByEmail,
      getUserByEmail,
    } from "@/services/auth/user.queries";
    import { data } from "motion/react-client";
    import { hashPassword, createAuthToken } from "@/services/auth/auth.service";
    import { cookies } from "next/headers";

    const { username, email, password } = body;

    const existing = await getUserByEmail(email);

    if (existing) {
      return { success: false, error: { message: "User already exists" } };
    }

    const hashed = hashPassword(password);

    const user = await createUserByEmail({
      username: username,
      email: email,
      password: hashed,
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Cannot create account" },
        { status: 400 },
      );
    }

    const token = createAuthToken({ id: user._id, email: user.email });

    const cookieStore = await cookies();
    cookieStore.set({
      name: "token",
      value: token,
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    return NextResponse.json({ success: true, data: user });
    */
  } catch {
    return NextResponse.json(
      { success: false, error: { message: "Internal Server error" } },
      { status: 500 },
    );
  }
}
