import bcrypt from "bcrypt";
import httpStatus from "http-status-codes";
import AppError from "../../errorHelpers/appError";
import { User } from "../user/user.model";
import { IUser } from "../user/user.interface";
import { createUserTokens, newCreateRefreshTokenWithAccessToken } from "../../utils/userToken";

// const register = async (payload: IUser) => {
//   const isExist = await User.findOne({ email: payload.email });
//   if (isExist) {
//     throw new AppError(httpStatus.BAD_REQUEST, "Email already in use");
//   }

//   const hashedPassword = await bcrypt.hash(payload.password, 10);

//   const newUser = await User.create({
//     ...payload,
//     password: hashedPassword,
//     role: payload.role || "customer", // default role
//   });

//   return newUser;
// };
const register = async (payload: IUser) => {
  const isExist = await User.findOne({ email: payload.email });
  if (isExist) {
    throw new AppError(httpStatus.BAD_REQUEST, "Email already in use");
  }

  const newUser = await User.create({
    ...payload,
    role: payload.role || "customer",
  });

  return newUser;
};

const login = async (payload: { email: string; password: string }) => {
  const user = await User.findOne({ email: payload.email }).select("+password"); // <--- note +password
if (!user) throw new AppError(404, "User not found");

const isMatch = await bcrypt.compare(payload.password, user.password);
if (!isMatch) throw new AppError(401, "Incorrect password");

 
  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found");
  }


  const tokens = createUserTokens(user);

  return { user, tokens };
};

const refreshAccessToken = async (refreshToken: string) => {
  if (!refreshToken) {
    throw new AppError(httpStatus.BAD_REQUEST, "Refresh token required");
  }

  const accessToken =
    await newCreateRefreshTokenWithAccessToken(refreshToken);

  return accessToken;
};

export const AuthService = {
  register,
  login,
  refreshAccessToken,
};
