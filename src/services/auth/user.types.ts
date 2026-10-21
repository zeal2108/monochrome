import type { auth } from "@/lib/auth";
import { UserModel } from "@/models/User";
import { Schema } from "mongoose";

// Better Auth-derived types for all new authentication and session code.
export type AuthSession = typeof auth.$Infer.Session;
export type AuthUser = AuthSession["user"];

// Temporary type for the legacy Mongoose auth service. Keep this until that
// service and its callers are removed in the later migration step.
export type FetchedUser = Omit<UserModel, "password"> & {
  _id: Schema.Types.ObjectId;
};
