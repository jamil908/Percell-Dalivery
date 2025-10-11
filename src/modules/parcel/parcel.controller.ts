import { Request, Response, NextFunction } from "express";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { ParcelService } from "./parcel.service";
import { Types } from "mongoose";

export const ParcelController = {
  createParcel: catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    // logged-in user id
    const senderId = req.user?.id;
    if (!senderId) {
      throw new Error("Logged-in user ID not found");
    }
    const { receiverId, receiverName, receiverAddress, receiverPhone, weight } = req.body;

    const parcel = await ParcelService.create({
      senderId: new Types.ObjectId(senderId),      // convert to ObjectId
      receiverId: new Types.ObjectId(receiverId),  // convert to ObjectId
      receiverName,
      receiverAddress,
      receiverPhone,
      weight,
      status: req.body.status || "pending",
    });
    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Parcel created successfully",
      data: parcel,
    });
  }),

  getAllParcels: catchAsync(async (req: Request, res: Response) => {
    const parcels = await ParcelService.getAll();
    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "All parcels retrieved",
      data: parcels,
    });
  }),

  getParcelById: catchAsync(async (req: Request, res: Response) => {
    const parcel = await ParcelService.getById(req.params.id);
    if (!parcel) throw new Error("Parcel not found");
    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Parcel retrieved",
      data: parcel,
    });
  }),

  updateParcel: catchAsync(async (req: Request, res: Response) => {
    const parcel = await ParcelService.update(req.params.id, req.body);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Parcel updated successfully",
      data: parcel,
    });
  }),

  deleteParcel: catchAsync(async (req: Request, res: Response) => {
    await ParcelService.delete(req.params.id);
    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Parcel deleted",
      data: null,
    });
  }),
};
