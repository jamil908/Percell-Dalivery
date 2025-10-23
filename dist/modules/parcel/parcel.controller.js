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
exports.ParcelController = void 0;
const sendResponse_1 = require("../../utils/sendResponse");
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const catchAsync_1 = require("../../utils/catchAsync");
const parcel_service_1 = require("./parcel.service");
const mongoose_1 = require("mongoose");
exports.ParcelController = {
    createParcel: (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
        var _a;
        // logged-in user id
        const senderId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        if (!senderId) {
            throw new Error("Logged-in user ID not found");
        }
        const { receiverId, receiverName, receiverAddress, receiverPhone, weight } = req.body;
        const parcel = yield parcel_service_1.ParcelService.create({
            senderId: new mongoose_1.Types.ObjectId(senderId), // convert to ObjectId
            receiverId: new mongoose_1.Types.ObjectId(receiverId), // convert to ObjectId
            receiverName,
            receiverAddress,
            receiverPhone,
            weight,
            status: req.body.status || "pending",
        });
        (0, sendResponse_1.sendResponse)(res, {
            success: true,
            statusCode: http_status_codes_1.default.CREATED,
            message: "Parcel created successfully",
            data: parcel,
        });
    })),
    getAllParcels: (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const parcels = yield parcel_service_1.ParcelService.getAll();
        (0, sendResponse_1.sendResponse)(res, {
            success: true,
            statusCode: http_status_codes_1.default.OK,
            message: "All parcels retrieved",
            data: parcels,
        });
    })),
    getParcelById: (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const parcel = yield parcel_service_1.ParcelService.getById(req.params.id);
        if (!parcel)
            throw new Error("Parcel not found");
        (0, sendResponse_1.sendResponse)(res, {
            success: true,
            statusCode: http_status_codes_1.default.OK,
            message: "Parcel retrieved",
            data: parcel,
        });
    })),
    updateParcel: (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const parcel = yield parcel_service_1.ParcelService.update(req.params.id, req.body);
        (0, sendResponse_1.sendResponse)(res, {
            success: true,
            statusCode: http_status_codes_1.default.OK,
            message: "Parcel updated successfully",
            data: parcel,
        });
    })),
    deleteParcel: (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
        yield parcel_service_1.ParcelService.delete(req.params.id);
        (0, sendResponse_1.sendResponse)(res, {
            success: true,
            statusCode: http_status_codes_1.default.OK,
            message: "Parcel deleted",
            data: null,
        });
    })),
};
