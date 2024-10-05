"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BadRequestException = void 0;
class BadRequestException extends Error {
    constructor(message, status = 400) {
        super(message || "Bad Request");
        this.status = status;
        this.name = "BadRequestException";
    }
}
exports.BadRequestException = BadRequestException;
//# sourceMappingURL=bad.request.exception.js.map