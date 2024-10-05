"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpStatusCode = void 0;
class HttpStatusCode {
    // You can add more status codes as needed
    /**
     * Returns the message corresponding to a status code.
     */
    static getMessage(statusCode) {
        const messages = {
            [HttpStatusCode.OK]: 'OK',
            [HttpStatusCode.CREATED]: 'Created',
            [HttpStatusCode.ACCEPTED]: 'Accepted',
            [HttpStatusCode.NO_CONTENT]: 'No Content',
            [HttpStatusCode.BAD_REQUEST]: 'Bad Request',
            [HttpStatusCode.UNAUTHORIZED]: 'Unauthorized',
            [HttpStatusCode.FORBIDDEN]: 'Forbidden',
            [HttpStatusCode.NOT_FOUND]: 'Not Found',
            [HttpStatusCode.METHOD_NOT_ALLOWED]: 'Method Not Allowed',
            [HttpStatusCode.CONFLICT]: 'Conflict',
            [HttpStatusCode.UNPROCESSABLE_ENTITY]: 'Unprocessable Entity',
            [HttpStatusCode.UNAVAILABLE_FOR_LEGAL_REASONS]: 'Unavailable For Legal Reasons',
            [HttpStatusCode.INTERNAL_SERVER_ERROR]: 'Internal Server Error',
            [HttpStatusCode.NOT_IMPLEMENTED]: 'Not Implemented',
            [HttpStatusCode.BAD_GATEWAY]: 'Bad Gateway',
            [HttpStatusCode.SERVICE_UNAVAILABLE]: 'Service Unavailable',
        };
        return messages[statusCode] || 'Unknown Status Code';
    }
}
exports.HttpStatusCode = HttpStatusCode;
HttpStatusCode.OK = 200;
HttpStatusCode.CREATED = 201;
HttpStatusCode.ACCEPTED = 202;
HttpStatusCode.NO_CONTENT = 204;
HttpStatusCode.BAD_REQUEST = 400;
HttpStatusCode.UNAUTHORIZED = 401;
HttpStatusCode.FORBIDDEN = 403;
HttpStatusCode.NOT_FOUND = 404;
HttpStatusCode.METHOD_NOT_ALLOWED = 405;
HttpStatusCode.CONFLICT = 409;
HttpStatusCode.UNPROCESSABLE_ENTITY = 422;
HttpStatusCode.UNAVAILABLE_FOR_LEGAL_REASONS = 451;
HttpStatusCode.INTERNAL_SERVER_ERROR = 500;
HttpStatusCode.NOT_IMPLEMENTED = 501;
HttpStatusCode.BAD_GATEWAY = 502;
HttpStatusCode.SERVICE_UNAVAILABLE = 503;
//# sourceMappingURL=HttpStatusCode.js.map