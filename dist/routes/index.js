"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_route_1 = __importDefault(require("../modules/user/user.route"));
const auth_route_1 = require("../modules/auth/auth.route");
const parcel_route_1 = __importDefault(require("../modules/parcel/parcel.route"));
const router = express_1.default.Router();
router.use("/users", user_route_1.default);
router.use("/auth", auth_route_1.AuthRoutes);
router.use("/parcels", parcel_route_1.default);
exports.default = router;
