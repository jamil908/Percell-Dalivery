"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parcelValidation = void 0;
const zod_1 = require("zod");
exports.parcelValidation = zod_1.z.object({
    //   senderId: z.string().min(1, "SenderId is required"),
    receiverName: zod_1.z.string().min(1, "Receiver name is required"),
    receiverAddress: zod_1.z.string().min(1, "Receiver address is required"),
    receiverPhone: zod_1.z.string().min(1, "Receiver phone is required"),
    weight: zod_1.z.number().positive("Weight must be positive"),
    status: zod_1.z.enum(["pending", "picked", "in-transit", "delivered", "cancelled"]).optional(),
    assignedTo: zod_1.z.string().optional(),
});
