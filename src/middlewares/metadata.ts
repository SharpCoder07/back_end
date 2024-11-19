import { Request, Response, NextFunction } from 'express';

export function metadata(req: Request, res: Response, next: NextFunction) {
    req.body = req.body || {};
    req.body.data = req.body.data || {};
    req.body.data.ipAddress = req.ip ?? 'Unknown'; 
    req.body.data.userAgent =  req.headers['user-agent'] ?? 'Unknown';; 

    next();
}
