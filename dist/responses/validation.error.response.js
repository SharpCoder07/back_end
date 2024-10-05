"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidationErrorResponse = void 0;
class ValidationErrorResponse {
    constructor(res, status_code = 500, errors, message = 'Fix the validation errors') {
        this.toJsonResponse = () => {
            return this.res.status(this.status_code).json({ success: false, data: [], errors: this.customValidationError(this.errors), message: this.message });
        };
        this.errors = errors;
        this.status_code = status_code;
        this.message = message;
        this.res = res;
        this.toJsonResponse();
    }
    customValidationError(errors) {
        let response = new Array;
        errors.map((error) => {
            response.push({ field: error.property, message: error.constraints });
        });
        return response;
    }
}
exports.ValidationErrorResponse = ValidationErrorResponse;
//# sourceMappingURL=validation.error.response.js.map