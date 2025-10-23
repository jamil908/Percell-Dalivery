"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUsers = exports.deleteUser = exports.updateUserBlockStatus = exports.updateUserRole = exports.registerUser = void 0;
const user_service_1 = require("./user.service");
const user_model_1 = require("./user.model");
const registerUser = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const payload = req.body;
        const user = yield user_service_1.UserService.register(payload);
        // don't return password
        const safe = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        };
        res.status(201).json({ success: true, data: safe });
    }
    catch (err) {
        next(err);
    }
});
exports.registerUser = registerUser;
const updateUserRole = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.params.id;
        const { role } = req.body;
        // Validate role
        const validRoles = ["admin", "sender", "receiver", "customer"];
        if (!validRoles.includes(role)) {
            return res.status(400).json({ success: false, message: "Invalid role" });
        }
        const user = yield user_model_1.User.findByIdAndUpdate(userId, { role }, { new: true }).select("-password");
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        res.json({ success: true, message: "Role updated successfully", user });
    }
    catch (err) {
        next(err);
    }
});
exports.updateUserRole = updateUserRole;
const updateUserBlockStatus = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.params.id;
        const { isBlocked } = req.body; // true বা false
        if (typeof isBlocked !== "boolean") {
            return res.status(400).json({ success: false, message: "isBlocked must be boolean" });
        }
        const user = yield user_model_1.User.findByIdAndUpdate(userId, { isBlocked }, { new: true }).select("-password");
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        res.json({
            success: true,
            message: `User has been ${isBlocked ? "blocked" : "unblocked"} successfully`,
            user,
        });
    }
    catch (err) {
        next(err);
    }
});
exports.updateUserBlockStatus = updateUserBlockStatus;
const deleteUser = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.params.id;
        const user = yield user_model_1.User.findByIdAndUpdate(userId, { isDeleted: true }, { new: true }).select("-password");
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        res.json({
            success: true,
            message: "User has been deleted successfully",
            user,
        });
    }
    catch (err) {
        next(err);
    }
});
exports.deleteUser = deleteUser;
const getUsers = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const users = yield user_service_1.UserService.getAll();
        res.json({ success: true, data: users });
    }
    catch (err) {
        next(err);
    }
});
exports.getUsers = getUsers;
