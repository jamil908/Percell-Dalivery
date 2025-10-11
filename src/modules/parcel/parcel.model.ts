import { Schema, model } from "mongoose";
import { IParcel } from "./parcel.interface";

const parcelSchema = new Schema<IParcel>(
  {
    senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    receiverId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    receiverName: { type: String, required: true },
    receiverAddress: { type: String, required: true },
    receiverPhone: { type: String, required: true },
    weight: { type: Number, required: true },
    status: { 
      type: String, 
      enum: ["pending", "picked", "in-transit", "delivered", "cancelled"], 
      default: "pending" 
    },
    assignedTo: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export const Parcel = model<IParcel>("Parcel", parcelSchema);
