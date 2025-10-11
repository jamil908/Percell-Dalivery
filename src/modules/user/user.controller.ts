import { Request, Response, NextFunction } from "express";
import { UserService } from "./user.service";
import { User } from "./user.model";

export const registerUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = req.body;
    const user = await UserService.register(payload);
    // don't return password
    const safe = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
    res.status(201).json({ success: true, data: safe });
  } catch (err) {
    next(err);
  }
};
export const updateUserRole = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.params.id;
    const { role } = req.body;

    // Validate role
    const validRoles = ["admin", "sender", "receiver","customer"];
    if (!validRoles.includes(role)) {
      return res.status(400).json({ success: false, message: "Invalid role" });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { role },
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, message: "Role updated successfully", user });
  } catch (err) {
    next(err);
  }
};

export const updateUserBlockStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.params.id;
    const { isBlocked } = req.body; // true বা false
    
    if (typeof isBlocked !== "boolean") {
      return res.status(400).json({ success: false, message: "isBlocked must be boolean" });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { isBlocked },
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({
      success: true,
      message: `User has been ${isBlocked ? "blocked" : "unblocked"} successfully`,
      user,
    });
  } catch (err) {
    next(err);
  }
};
export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.params.id;

    const user = await User.findByIdAndUpdate(
      userId,
      { isDeleted: true },
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({
      success: true,
      message: "User has been deleted successfully",
      user,
    });
  } catch (err) {
    next(err);
  }
};

export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await UserService.getAll();
    res.json({ success: true, data: users });
  } catch (err) {
    next(err);
  }
};
