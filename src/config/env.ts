import dotenv from "dotenv";

dotenv.config();

export const envVars = {
  PORT: process.env.PORT || 5000,
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_ACCESS_SECRET:process.env.JWT_ACCESS_SECRET,
  JWT_REFRESH_SECRET:process.env.JWT_REFRESH_SECRET,
 JWT_ACCESS_EXPIRES:process.env.JWT_ACCESS_EXPIRES,
 JWT_REFRESH_EXPIRES:process.env.JWT_REFRESH_EXPIRES,
  NODE_ENV: process.env.NODE_ENV || "development",
};
