"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const parcel_controller_1 = require("./parcel.controller");
const validRequest_1 = require("../../middlewares/validRequest");
const parcel_validation_1 = require("./parcel.validation");
const auth_middleware_1 = require("../../middlewares/auth.middleware");
const parcelRoutes = express_1.default.Router();
// create parcel (any logged-in user)
parcelRoutes.post("/", (0, auth_middleware_1.checkAuth)("sender", "admin"), (0, validRequest_1.validRequest)(parcel_validation_1.parcelValidation), parcel_controller_1.ParcelController.createParcel);
// get all parcels (admin only)
parcelRoutes.get("/", (0, auth_middleware_1.checkAuth)("sender", "receiver", "admin"), parcel_controller_1.ParcelController.getAllParcels);
// get parcel by id
parcelRoutes.get("/:id", (0, auth_middleware_1.checkAuth)("sender", "receiver", "admin"), parcel_controller_1.ParcelController.getParcelById);
// update parcel
parcelRoutes.patch("/:id", (0, auth_middleware_1.checkAuth)("sender", "receiver", "admin"), parcel_controller_1.ParcelController.updateParcel);
// delete parcel
parcelRoutes.delete("/:id", (0, auth_middleware_1.checkAuth)("admin", "sender"), parcel_controller_1.ParcelController.deleteParcel);
exports.default = parcelRoutes;
