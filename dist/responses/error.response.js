"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorResponse = void 0;
class ErrorResponse {
    constructor(res, statusCode, data = [], message = "Some error please try again later!") {
        this.toJsonResponse = () => {
            return this.res.status(this.statusCode).json({ success: false, data: this.data, message: this.message });
        };
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.res = res;
        this.toJsonResponse();
    }
}
exports.ErrorResponse = ErrorResponse;
//# sourceMappingURL=error.response.js.map