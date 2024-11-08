import { Request, Response, NextFunction } from 'express';

export function requestMetadataMiddleware(req: Request, res: Response, next: NextFunction) {
    const ipAddress = req.ip as string || 'Unknown';
    const userAgent = req.headers['user-agent'] as string || 'Unknown';
    const userId = req.user?.id || 1;

    req.metadata = { ipAddress, userAgent, userId };

    next();
}
