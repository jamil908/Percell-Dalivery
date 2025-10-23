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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_controller_1 = require("./user.controller");
const validRequest_1 = require("../../middlewares/validRequest");
const user_validation_1 = require("./user.validation");
const auth_middleware_1 = require("../../middlewares/auth.middleware");
const auth_controller_1 = require("../auth/auth.controller");
const user_model_1 = require("./user.model");
const router = express_1.default.Router();
router.post("/register", (0, validRequest_1.validRequest)(user_validation_1.userValidation), user_controller_1.registerUser);
router.post("/login", auth_controller_1.AuthController.loginUser);
// =======================
// Protected Routes (Any logged-in user)
// =======================
router.get("/me", (0, auth_middleware_1.checkAuth)("sender", "receiver", "admin"), (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const user = yield user_model_1.User.findById((_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a.id).select("-password");
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        res.json({ success: true, user });
    }
    catch (err) {
        next(err);
    }
}));
// =======================
// Admin-only Routes
// =======================
router.get("/", (0, auth_middleware_1.checkAuth)("admin"), user_controller_1.getUsers); // Admin can see all users
router.patch("/update-role/:id", (0, auth_middleware_1.checkAuth)("admin"), // Only admin can update role
user_controller_1.updateUserRole);
router.patch("/block/:id", (0, auth_middleware_1.checkAuth)("admin"), // তোমার নতুন checkAuth middleware
user_controller_1.updateUserBlockStatus);
// Admin-only delete route
router.delete("/:id", (0, auth_middleware_1.checkAuth)("admin"), // নতুন checkAuth middleware ব্যবহার
user_controller_1.deleteUser);
exports.default = router;
