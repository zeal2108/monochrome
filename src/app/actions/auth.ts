"use server";
import { randomBytes, scryptSync } from "crypto";
import jwt, { Secret } from "jsonwebtoken";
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

const JWT_SECRET: Secret = process.env.JWT_SECRET as Secret;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined in .env");
}

function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, stored: string) {
  try {
    const [salt, key] = stored.split(":");
    const derived = scryptSync(password, salt, 64).toString("hex");
    return derived === key;
  } catch {
    return false;
  }
}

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

    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, {
      expiresIn: "7d",
    });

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

    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, {
      expiresIn: "7d",
    });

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
    console.log(error);
    return { success: false, error: { message: "Could not login" } };
  }
}
