import express from "express";
import { registerUser, getUsers, updateUserRole, updateUserBlockStatus, deleteUser,  } from "./user.controller";
import { validRequest } from "../../middlewares/validRequest";
import { userValidation } from "./user.validation";
import { checkAuth } from "../../middlewares/auth.middleware";
import { AuthController } from "../auth/auth.controller";
import { User } from "./user.model";

const router = express.Router();
// router.post("/auth/register", validRequest(userValidation), registerUser);
// router.post("/auth/login", AuthController.loginUser);

// =======================
// Protected Routes (Any logged-in user)
// =======================
router.get("/me", checkAuth("sender", "receiver", "admin"), async (req, res, next) => {
  try {
    const user = await User.findById(req?.user?.id).select("-password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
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
  checkAuth("admin"),  // checkAuth middleware
  updateUserBlockStatus
);
// Admin-only delete route
router.delete(
  "/:id",
  checkAuth("admin"),  //  checkAuth middleware ব্যবহার
  deleteUser
);


export default router;








