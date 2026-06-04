import { Schema } from "mongoose";

import { connectDB } from "../../lib/db";
import { User, UserModel } from "../../models/User";
import { FetchedUser } from "./user.types";

export async function createUserByEmail(data: UserModel): Promise<FetchedUser> {
  await connectDB();
  const doc = await User.create(data);
  const obj = doc.toObject();
  if (obj && typeof obj === "object") {
    delete obj.password;
  }

  return obj as FetchedUser;
}

export async function getUserByEmail(
  email: string,
  includePassword = false,
): Promise<FetchedUser | UserModel> {
  await connectDB();
  const query = User.findOne({ email });

  if (!includePassword) {
    query.select("-password");
  }

  const user = await query.lean();

  return user;
}

export async function getUserById(id: string) {
  await connectDB();
  const user = await User.findById(id).select("-password").lean();

  if (!user) throw new Error("user with this id does not exist");

  return user;
}
