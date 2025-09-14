import { Types } from "mongoose";
import { IParcel } from "./parcel.interface";
import { Parcel } from "./parcel.model";

export const ParcelService = {
  create: async (payload: Partial<IParcel>) => {
    const parcel = await Parcel.create(payload);
    return parcel;
  },

  getAll: async () => {
    const parcels = await Parcel.find().populate("senderId assignedTo", "-password");
    return parcels;
  },

  getById: async (id: string) => {
    const parcel = await Parcel.findById(id).populate("senderId assignedTo", "-password");
    return parcel;
  },

   update: async (id: string, payload: Partial<IParcel>) => {
    // Validate assignedTo if present
    if (payload.assignedTo && !Types.ObjectId.isValid(payload.assignedTo)) {
      throw new Error("assignedTo must be a valid ObjectId");
    }

    const parcel = await Parcel.findByIdAndUpdate(id, payload, { new: true }).populate("senderId assignedTo", "-password");
    if (!parcel) throw new Error("Parcel not found");

    return parcel;
  },

  delete: async (id: string) => {
    await Parcel.findByIdAndDelete(id);
  },
};
