import { Document, Types } from "mongoose";
import { TParcelStatus } from "../../constants/user";



export interface IParcel extends Document {
  senderId: Types.ObjectId;
  receiverId: Types.ObjectId;

  receiverName: string;
  receiverAddress: string;
  receiverPhone: string;
  weight: number;
  status: TParcelStatus;
  assignedTo?: Types.ObjectId; // courier/sender user id
  createdAt?: Date;
  updatedAt?: Date;
}
