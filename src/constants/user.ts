export const USER_ROLES = {
  ADMIN: "admin",
  SENDER: "sender",
  RECEIVER: "receiver",
  CUSTOMER:"customer"
} as const;

export type TUserRole = typeof USER_ROLES[keyof typeof USER_ROLES];
export type TParcelStatus = "pending" | "picked" | "in-transit" | "delivered" | "cancelled";