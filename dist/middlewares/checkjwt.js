"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CheckJwt = void 0;
const error_response_1 = require("../responses/error.response");
const HttpStatusCode_1 = require("../utils/HttpStatusCode");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class CheckJwt {
    static async check(req, res, next) {
        try {
            const token = req.cookies?.accessToken || req.headers['authorization']?.split(' ')?.[1];
            if (!token || token == null)
                return new error_response_1.ErrorResponse(res, HttpStatusCode_1.HttpStatusCode.UNAUTHORIZED, [], "Access Denied / Unauthorized request");
            const secret = process.env.JWT_ACCESS_TOKEN_SECRET_KEY;
            let verifiedUser = jsonwebtoken_1.default.verify(token, secret);
            if (!verifiedUser)
                return new error_response_1.ErrorResponse(res, HttpStatusCode_1.HttpStatusCode.UNAUTHORIZED, [], "Unauthorized request");
            next();
        }
        catch (error) {
            console.log(error);
            return new error_response_1.ErrorResponse(res, HttpStatusCode_1.HttpStatusCode.UNAUTHORIZED, [], 'Invalid user');
        }
    }
}
exports.CheckJwt = CheckJwt;
//# sourceMappingURL=checkjwt.js.map