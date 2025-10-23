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
exports.User = void 0;
const mongoose_1 = require("mongoose");
const bcrypt_1 = __importDefault(require("bcrypt"));
const user_1 = require("../../constants/user");
const userSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false }, // do not return by default
    role: {
        type: String,
        enum: Object.values(user_1.USER_ROLES),
        default: user_1.USER_ROLES.SENDER,
    },
    isBlocked: { type: Boolean, default: false },
}, { timestamps: true });
// hash password before save
userSchema.pre("save", function (next) {
    return __awaiter(this, void 0, void 0, function* () {
        // @ts-ignore
        if (!this.isModified || !this.isModified("password"))
            return next();
        // @ts-ignore
        const hashed = yield bcrypt_1.default.hash(this.password, 10);
        // @ts-ignore
        this.password = hashed;
        next();
    });
});
// helper instance method to compare password (optional)
// userSchema.methods.comparePassword = async function (candidatePassword: string) {
//   const isMatch = await bcrypt.compare(candidatePassword, this.password);
//   return isMatch;
// };
exports.User = (0, mongoose_1.model)("User", userSchema);
