import { NextResponse } from "next/server";
import { logoutUser } from "@/app/actions/auth";

export async function POST() {
  const result = await logoutUser();

  if (!result.success) {
    return NextResponse.json(result);
  }

  return NextResponse.json(result);
}
