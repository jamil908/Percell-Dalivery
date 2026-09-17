import express from "express";
import userRoutes from "../modules/user/user.route";
import { AuthRoutes } from "../modules/auth/auth.route";
import parcelRoutes from "../modules/parcel/parcel.route";

const router = express.Router();

console.log("📍 Registering Auth Routes...");
console.log("📍 Registering User Routes...");
console.log("📍 Registering Parcel Routes...");

router.use("/users", userRoutes);
router.use("/auth", AuthRoutes);
router.use("/parcels", parcelRoutes);

console.log("✅ All routes registered!");

export default router;