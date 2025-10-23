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
exports.AuthService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const appError_1 = __importDefault(require("../../errorHelpers/appError"));
const user_model_1 = require("../user/user.model");
const userToken_1 = require("../../utils/userToken");
// const register = async (payload: IUser) => {
//   const isExist = await User.findOne({ email: payload.email });
//   if (isExist) {
//     throw new AppError(httpStatus.BAD_REQUEST, "Email already in use");
//   }
//   const hashedPassword = await bcrypt.hash(payload.password, 10);
//   const newUser = await User.create({
//     ...payload,
//     password: hashedPassword,
//     role: payload.role || "customer", // default role
//   });
//   return newUser;
// };
const register = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield user_model_1.User.findOne({ email: payload.email });
    if (isExist) {
        throw new appError_1.default(http_status_codes_1.default.BAD_REQUEST, "Email already in use");
    }
    const newUser = yield user_model_1.User.create(Object.assign(Object.assign({}, payload), { role: payload.role || "customer" }));
    return newUser;
});
const login = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield user_model_1.User.findOne({ email: payload.email }).select("+password"); // <--- note +password
    if (!user)
        throw new appError_1.default(404, "User not found");
    const isMatch = yield bcrypt_1.default.compare(payload.password, user.password);
    if (!isMatch)
        throw new appError_1.default(401, "Incorrect password");
    if (!user) {
        throw new appError_1.default(http_status_codes_1.default.NOT_FOUND, "User not found");
    }
    const tokens = (0, userToken_1.createUserTokens)(user);
    return { user, tokens };
});
const refreshAccessToken = (refreshToken) => __awaiter(void 0, void 0, void 0, function* () {
    if (!refreshToken) {
        throw new appError_1.default(http_status_codes_1.default.BAD_REQUEST, "Refresh token required");
    }
    const accessToken = yield (0, userToken_1.newCreateRefreshTokenWithAccessToken)(refreshToken);
    return accessToken;
});
exports.AuthService = {
    register,
    login,
    refreshAccessToken,
};
