import express from "express";
import userRoutes from "../modules/user/user.route";
import { AuthRoutes } from "../modules/auth/auth.route";

const router = express.Router();

router.use("/users", userRoutes);
router.use("/auth", AuthRoutes);

export default router;
