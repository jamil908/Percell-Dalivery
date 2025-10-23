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
exports.ParcelService = void 0;
const mongoose_1 = require("mongoose");
const parcel_model_1 = require("./parcel.model");
exports.ParcelService = {
    // create: async (payload: Partial<IParcel>) => {
    //   const parcel = await Parcel.create(payload);
    //   return parcel;
    // },
    create: (payload) => __awaiter(void 0, void 0, void 0, function* () {
        // Convert senderId and assignedTo to ObjectId if they exist
        if (payload.senderId && typeof payload.senderId === "string") {
            payload.senderId = new mongoose_1.Types.ObjectId(payload.senderId);
        }
        if (payload.assignedTo && typeof payload.assignedTo === "string") {
            payload.assignedTo = new mongoose_1.Types.ObjectId(payload.assignedTo);
        }
        const parcel = yield parcel_model_1.Parcel.create(payload);
        return parcel;
    }),
    getAll: () => __awaiter(void 0, void 0, void 0, function* () {
        const parcels = yield parcel_model_1.Parcel.find().populate("senderId assignedTo", "-password");
        return parcels;
    }),
    getById: (id) => __awaiter(void 0, void 0, void 0, function* () {
        const parcel = yield parcel_model_1.Parcel.findById(id).populate("senderId assignedTo", "-password");
        return parcel;
    }),
    update: (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
        // Validate assignedTo if present
        if (payload.assignedTo && !mongoose_1.Types.ObjectId.isValid(payload.assignedTo)) {
            throw new Error("assignedTo must be a valid ObjectId");
        }
        const parcel = yield parcel_model_1.Parcel.findByIdAndUpdate(id, payload, { new: true }).populate("senderId assignedTo", "-password");
        if (!parcel)
            throw new Error("Parcel not found");
        return parcel;
    }),
    delete: (id) => __awaiter(void 0, void 0, void 0, function* () {
        yield parcel_model_1.Parcel.findByIdAndDelete(id);
    }),
};
