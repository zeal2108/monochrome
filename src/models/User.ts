import mongoose, { ObjectId } from "mongoose";
import { Schema } from "mongoose";

export interface UserModel {
  username: string;
  email: string;
  password: string;
}

const UserSchema = new Schema<UserModel>(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export const User = mongoose.models.User || mongoose.model("User", UserSchema);
