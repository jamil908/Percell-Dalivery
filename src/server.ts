import mongoose from "mongoose";
import { app } from "./app";
import { envVars } from "./config/env";

async function startServer() {
  try {
    console.log("Database URL:", envVars.DATABASE_URL);

    await mongoose.connect(envVars.DATABASE_URL as string);
    console.log("✅ Database connected");

    app.listen(envVars.PORT, () => {
      console.log(`🚀 Server running on port ${envVars.PORT}`);
    });
  } catch (err) {
    console.error("❌ DB connection failed", err);
  }
}

startServer();
