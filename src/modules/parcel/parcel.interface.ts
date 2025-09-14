import { Document } from "mongoose";
import { TParcelStatus } from "../../constants/user";



export interface IParcel extends Document {
  senderId: string;
  receiverName: string;
  receiverAddress: string;
  receiverPhone: string;
  weight: number;
  status: TParcelStatus;
  assignedTo?: string; // courier/sender user id
  createdAt?: Date;
  updatedAt?: Date;
}
