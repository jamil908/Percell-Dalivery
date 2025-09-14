import { z } from "zod";

export const parcelValidation = z.object({
//   senderId: z.string().min(1, "SenderId is required"),
  receiverName: z.string().min(1, "Receiver name is required"),
  receiverAddress: z.string().min(1, "Receiver address is required"),
  receiverPhone: z.string().min(1, "Receiver phone is required"),
  weight: z.number().positive("Weight must be positive"),
  status: z.enum(["pending", "picked", "in-transit", "delivered", "cancelled"]).optional(),
  assignedTo: z.string().optional(),
});
