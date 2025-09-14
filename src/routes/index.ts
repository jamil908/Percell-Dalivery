import express from "express";
import userRoutes from "../modules/user/user.route";
import { AuthRoutes } from "../modules/auth/auth.route";
import parcelRoutes from "../modules/parcel/parcel.route";

const router = express.Router();

router.use("/users", userRoutes);
router.use("/auth", AuthRoutes);
router.use("/parcels", parcelRoutes);
export default router;
