import { UserModel } from "@/models/User";

export type RegisterUserWithEmailInput = UserModel;

export type LoginUserWithEmailInput = {
  email: string;
  password: string;
};
