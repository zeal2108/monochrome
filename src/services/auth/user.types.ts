import { UserModel } from "@/models/User";
import { Schema } from "mongoose";

export type FetchedUser = Omit<UserModel, "password"> & {
  _id: Schema.Types.ObjectId;
};
