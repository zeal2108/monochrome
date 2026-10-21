import { NextRequest } from "next/server";
import jwt, { type Secret, JwtPayload } from "jsonwebtoken";
import { randomBytes, scryptSync } from "crypto";
import { Schema } from "mongoose";
import { cookies } from "next/headers";

const JWT_SECRET: Secret = process.env.JWT_SECRET as Secret;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined in .env");
}

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string) {
  try {
    const [salt, key] = stored.split(":");
    const derived = scryptSync(password, salt, 64).toString("hex");
    return derived === key;
  } catch {
    return false;
  }
}

export function createAuthToken(payload: {
  id: Schema.Types.ObjectId;
  email: string;
}): string {
  const token = jwt.sign({ id: payload.id, email: payload.email }, JWT_SECRET, {
    expiresIn: "7d",
  });
  return token;
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    return decoded;
  } catch {
    return null;
  }
}

export function getUserIdFromRequest(req: NextRequest): string | null {
  try {
    const token = req.cookies.get("token")?.value;
    if (!token) return null;

    const decoded: JwtPayload = jwt.verify(token, JWT_SECRET) as JwtPayload;
    return decoded?.id ?? null;
  } catch (err) {
    return null;
  }
}

export async function getUserIdfromCookie(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  const decoded = verifyToken(token);

  if (!decoded) return null;

  return decoded.id;
}
