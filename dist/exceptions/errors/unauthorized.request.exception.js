"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnauthorizedRequestException = void 0;
class UnauthorizedRequestException extends Error {
    constructor(message, status = 401) {
        super(message || "Unauthorized");
        this.status = status;
        this.name = "UnauthorizedRequestException";
    }
}
exports.UnauthorizedRequestException = UnauthorizedRequestException;
//# sourceMappingURL=unauthorized.request.exception.js.map