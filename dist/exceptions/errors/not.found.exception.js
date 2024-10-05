"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotFoundException = void 0;
class NotFoundException extends Error {
    constructor(message, status = 404) {
        super(message || "Not Found");
        this.status = status;
        this.name = "NotFoundException";
    }
}
exports.NotFoundException = NotFoundException;
//# sourceMappingURL=not.found.exception.js.map