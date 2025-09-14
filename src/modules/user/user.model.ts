import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";
import { IUser } from "./user.interface";
import { USER_ROLES } from "../../constants/user";

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false }, // do not return by default
    role: {
      type: String,
      enum: Object.values(USER_ROLES),
      default: USER_ROLES.SENDER,
    },
    isBlocked: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// hash password before save
userSchema.pre("save", async function (next) {
  // @ts-ignore
  if (!this.isModified || !this.isModified("password")) return next();
  // @ts-ignore
  const hashed = await bcrypt.hash(this.password, 10);
  // @ts-ignore
  this.password = hashed;
  next();
});

// helper instance method to compare password (optional)
// userSchema.methods.comparePassword = async function (candidatePassword: string) {
//   const isMatch = await bcrypt.compare(candidatePassword, this.password);
//   return isMatch;
// };

export const User = model<IUser>("User", userSchema);
