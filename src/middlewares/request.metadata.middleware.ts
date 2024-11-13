import { Request, Response, NextFunction } from 'express';

export function requestMetadataMiddleware(req: Request, res: Response, next: NextFunction) {
    req.body = req.body || {};
    req.body.data = req.body.data || {};
    const ipAddress = req.ip ?? 'Unknown';
    const userAgent = req.headers['user-agent'] ?? 'Unknown';
    const userId = req.user ? req.user.id : null;

    req.body.data.ipAddress = ipAddress; 
    req.body.data.userAgent = userAgent; 
    req.body.data.userId = userId;

    next();
}
