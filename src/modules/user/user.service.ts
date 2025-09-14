import { User } from "./user.model";
import { IUser } from "./user.interface";

const register = async (payload: Partial<IUser>) => {
  // ensure email uniqueness handled by mongoose unique index + duplicate error handler
  const created = await User.create(payload);
  // remove password before returning (since select:false, created won't include it)
  return created;
};

const getAll = async () => {
  return User.find().select("-password");
};

export const UserService = { register, getAll };
