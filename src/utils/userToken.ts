import { JwtPayload } from "jsonwebtoken";
import { envVars } from "../config/env";
import AppError from "../errorHelpers/appError";
import { User } from "../modules/user/user.model";
import { generateToken, verifyToken } from "./jwt";
import httpStatus from "http-status-codes";
import { IUser } from "../modules/user/user.interface";

/**
 * Generate access + refresh tokens for a user
 */
export const createUserTokens = (user: Partial<IUser>) => {
  const jwtPayload = {
    userId: user._id,
    email: user.email,
    role: user.role,
  };

  const accessToken = generateToken(
    jwtPayload,
    envVars.JWT_ACCESS_SECRET!,
    envVars.JWT_ACCESS_EXPIRES!
  );

  const refreshToken = generateToken(
    jwtPayload,
    envVars.JWT_REFRESH_SECRET!,
    envVars.JWT_REFRESH_EXPIRES!
  );

  return { accessToken, refreshToken };
};

/**
 * Verify refresh token and issue new access token
 */
export const newCreateRefreshTokenWithAccessToken = async (
  refreshToken: string
) => {
  const verifiedRefreshToken = verifyToken(
    refreshToken,
    envVars.JWT_REFRESH_SECRET!
  ) as JwtPayload;

  // check user exists
  const isUserExist = await User.findOne({ email: verifiedRefreshToken.email });

  if (!isUserExist) {
    throw new AppError(httpStatus.BAD_REQUEST, "User does not exist");
  }

  // ✅ Generate new access token
  const jwtPayload = {
    userId: isUserExist._id,
    email: isUserExist.email,
    role: isUserExist.role,
  };

  const accessToken = generateToken(
    jwtPayload,
    envVars.JWT_ACCESS_SECRET!,
    envVars.JWT_ACCESS_EXPIRES!
  );

  return accessToken;
};
