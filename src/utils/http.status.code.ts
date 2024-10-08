export class HttpStatusCode {
    static readonly OK: number = 200;
    static readonly CREATED: number = 201;
    static readonly ACCEPTED: number = 202;
    static readonly NO_CONTENT: number = 204;

    static readonly BAD_REQUEST: number = 400;
    static readonly UNAUTHORIZED: number = 401;
    static readonly FORBIDDEN: number = 403;
    static readonly NOT_FOUND: number = 404;
    static readonly METHOD_NOT_ALLOWED: number = 405;
    static readonly CONFLICT: number = 409;
    static readonly UNPROCESSABLE_ENTITY: number = 422;

    static readonly UNAVAILABLE_FOR_LEGAL_REASONS: number = 451;


    static readonly INTERNAL_SERVER_ERROR: number = 500;
    static readonly NOT_IMPLEMENTED: number = 501;
    static readonly BAD_GATEWAY: number = 502;
    static readonly SERVICE_UNAVAILABLE: number = 503;

    // You can add more status codes as needed

    /**
     * Returns the message corresponding to a status code.
     */
    static getMessage(statusCode: number): string {
        const messages: { [key: number]: string } = {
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
