"use server";
import { cookies } from "next/headers";

import {
  type ActionSuccessResponseType,
  ActionErrorResponseType,
} from "./types/action.response";

import {
  createUserByEmail,
  getUserByEmail,
} from "@/services/auth/user.queries";
import { RegisterUserWithEmailInput } from "./types/auth.input";
import { ReturnedUser } from "./types/auth.output";
import {
  createAuthToken,
  hashPassword,
  verifyPassword,
} from "@/services/auth/auth.service";

export async function registerUser(
  data: RegisterUserWithEmailInput,
): Promise<
  | ActionSuccessResponseType<{ token: string; user: ReturnedUser }>
  | ActionErrorResponseType
> {
  try {
    const existing = await getUserByEmail(data.email);

    if (existing) {
      return { success: false, error: { message: "User already exists" } };
    }

    const hashed = hashPassword(data.password);

    const user = await createUserByEmail({
      username: data.username,
      email: data.email,
      password: hashed,
    });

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

    return {
      success: true,
      data: { token, user },
    };
  } catch (error) {
    console.log(error);
    return { success: false, error: { message: "Could not register user" } };
  }
}

export async function loginUser(
  email: string,
  password: string,
): Promise<
  | ActionSuccessResponseType<{ token: string; user: ReturnedUser }>
  | ActionErrorResponseType
> {
  try {
    const user: any = await getUserByEmail(email, true);

    if (!user) {
      return { success: false, error: { message: "Invalid credentials" } };
    }

    const isValid = verifyPassword(password, user.password || "");

    if (!isValid) {
      return { success: false, error: { message: "Invalid credentials" } };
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

    return { success: true, data: { token, user } };
  } catch (error) {
    return { success: false, error: { message: "Could not login" } };
  }
}

export async function logoutUser(): Promise<
  ActionSuccessResponseType<null> | ActionErrorResponseType
> {
  try {
    const cookieStore = await cookies();
    try {
      // prefer delete when available
      cookieStore.delete("token");
    } catch (e) {
      cookieStore.set({
        name: "token",
        value: "",
        path: "/",
        expires: new Date(0),
      });
    }

    return { success: true, data: null };
  } catch (error) {
    console.log(error);
    return { success: false, error: { message: "Could not logout" } };
  }
}
