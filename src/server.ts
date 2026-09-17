import mongoose from "mongoose";
import { app } from "./app";
import { envVars } from "./config/env";

let isConnected = false;

async function connectDB() {
  if (isConnected) {
    return;
  }

  await mongoose.connect(envVars.DATABASE_URL as string);

  isConnected = true;

  console.log("✅ Database connected");
}

export default async function handler(req: any, res: any) {
  try {
    await connectDB();

    return app(req, res);
  } catch (error) {
    console.error("❌ Database connection failed:", error);

    return res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
}