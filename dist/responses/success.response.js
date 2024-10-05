"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuccessResponse = void 0;
class SuccessResponse {
    constructor(res, statusCode, data = [], message) {
        this.toJsonResponse = () => {
            return this.res.status(this.statusCode).json({ success: true, data: this.data, message: this.message });
        };
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.res = res;
        this.toJsonResponse();
    }
}
exports.SuccessResponse = SuccessResponse;
//# sourceMappingURL=success.response.js.map