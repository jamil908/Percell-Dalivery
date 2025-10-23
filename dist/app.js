"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const routes_1 = __importDefault(require("./routes"));
const notFound_1 = __importDefault(require("./middlewares/notFound"));
const globalError_1 = require("./middlewares/globalError");
exports.app = (0, express_1.default)();
exports.app.use((0, cors_1.default)({
    origin: ["http://localhost:4000", "http://localhost:4001", "https://percell-delivery-client.vercel.app"],
    credentials: true,
}));
exports.app.use(express_1.default.json());
// test route
exports.app.get("/", (req, res) => {
    res.send("Parcel Delivery API is running 🚀");
});
// main routes
exports.app.use("/api/v1", routes_1.default);
// 404
exports.app.use(notFound_1.default);
// global error
exports.app.use(globalError_1.globalError);
