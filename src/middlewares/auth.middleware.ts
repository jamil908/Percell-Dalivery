import { NextFunction, Request, Response } from "express";
import { envVars } from "../config/env";
import { verifyToken } from "../utils/jwt";
import { JwtPayload } from "jsonwebtoken";
import AppError from "../errorHelpers/appError";

export const checkAuth =
  (...authRoles: string[]) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const bearer = req.headers.authorization;
      if (!bearer || !bearer.startsWith("Bearer ")) {
        throw new AppError(403, "Token not provided");
      }

      const token = bearer.split(" ")[1];

      const verifiedToken = verifyToken(
        token,
        envVars.JWT_ACCESS_SECRET!
      ) as JwtPayload & { userId: string; role: string };

      if (!authRoles.includes(verifiedToken.role)) {
        throw new AppError(403, "You are not permitted to access this route");
      }

      req.user = { id: verifiedToken.userId, role: verifiedToken.role };
      next();
    } catch (error) {
      next(error);
    }
  };
