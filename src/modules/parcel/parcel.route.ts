import express from "express";
import { ParcelController } from "./parcel.controller";
import { validRequest } from "../../middlewares/validRequest";
import { parcelValidation } from "./parcel.validation";
import { checkAuth } from "../../middlewares/auth.middleware";

const parcelRoutes = express.Router();

// create parcel (any logged-in user)
parcelRoutes.post("/", checkAuth("sender", "admin"), validRequest(parcelValidation), ParcelController.createParcel);

// get all parcels (admin only)
parcelRoutes.get("/", checkAuth("sender", "receiver", "admin"), ParcelController.getAllParcels);

// get parcel by id
parcelRoutes.get("/:id", checkAuth("sender", "receiver", "admin"), ParcelController.getParcelById);

// update parcel
parcelRoutes.patch("/:id", checkAuth("sender", "receiver", "admin"), ParcelController.updateParcel);

// delete parcel
parcelRoutes.delete("/:id", checkAuth("admin","sender"), ParcelController.deleteParcel);

export default parcelRoutes;
