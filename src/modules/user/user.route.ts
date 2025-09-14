import express from "express";
import { registerUser, getUsers, updateUserRole, updateUserBlockStatus, deleteUser,  } from "./user.controller";
import { validRequest } from "../../middlewares/validRequest";
import { userValidation } from "./user.validation";
import { checkAuth } from "../../middlewares/auth.middleware";
import { AuthController } from "../auth/auth.controller";

const router = express.Router();
router.post("/register", validRequest(userValidation), registerUser);
router.post("/login", AuthController.loginUser);

// =======================
// Protected Routes (Any logged-in user)
// =======================
router.get("/me", checkAuth("sender", "receiver", "admin"), (req, res) => {
  res.json({ success: true, user: req.user });
});

// =======================
// Admin-only Routes
// =======================
router.get("/", checkAuth("admin"), getUsers); // Admin can see all users

router.patch(
  "/update-role/:id",
  checkAuth("admin"), // Only admin can update role
  updateUserRole
);
router.patch(
  "/block/:id",
  checkAuth("admin"),  // তোমার নতুন checkAuth middleware
  updateUserBlockStatus
);
// Admin-only delete route
router.delete(
  "/:id",
  checkAuth("admin"),  // নতুন checkAuth middleware ব্যবহার
  deleteUser
);


export default router;








