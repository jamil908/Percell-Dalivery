import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { AuthService } from "./auth.service";
import { setAuthCookies } from "../../utils/setCookies";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";

const registerUser = catchAsync(async (req: Request, res: Response) => {
  const result = await AuthService.register(req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "User registered successfully",
    data: result,
  });
});


const loginUser = catchAsync(async (req: Request, res: Response) => {
  const { user, tokens } = await AuthService.login(req.body);

  // 🔑 set cookies
  setAuthCookies(res, tokens);

  // password remove before sending response
  const { password, ...userWithoutPassword } = user.toObject();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Login successful",
    data: { user: userWithoutPassword, tokens },
  });
});

const refreshToken = catchAsync(async (req: Request, res: Response) => {
  const refreshToken =
    req.cookies.refreshToken || req.body.refreshToken;

  const accessToken =
    await AuthService.refreshAccessToken(refreshToken);

  // res.cookie("accessToken", accessToken, {
  //   httpOnly: true,
  //   secure: process.env.NODE_ENV === "production",
  //   sameSite: "lax",
  // });
res.cookie("accessToken", accessToken, {
  httpOnly: true,
  secure: false, // development এ false
  sameSite: "lax",
});


  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "New access token generated",
    data: { accessToken },
  });
});

const logoutUser = catchAsync(async (req: Request, res: Response) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Logged out successfully",
    data:null
  });
});

export const AuthController = {
  registerUser,
  loginUser,
  refreshToken,
  logoutUser,
};
