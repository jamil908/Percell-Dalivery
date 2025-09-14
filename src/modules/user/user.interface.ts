import { Document } from "mongoose";
import { TUserRole } from "../../constants/user";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: TUserRole;
  isBlocked: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
