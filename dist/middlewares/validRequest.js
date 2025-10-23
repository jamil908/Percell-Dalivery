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
Object.defineProperty(exports, "__esModule", { value: true });
exports.validRequest = void 0;
const validRequest = (schema) => (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        req.body = yield schema.parseAsync(req.body);
        next();
    }
    catch (error) {
        next(error);
    }
});
exports.validRequest = validRequest;
// import { NextFunction, Request, Response } from "express"
// import { ZodObject } from "zod"
// export const validRequest = (zodSchema : ZodObject) =>async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     req.body =await zodSchema.parseAsync(req.body)
//     next()
//   } catch (error) {
//     next(error)
//   }
//   }
