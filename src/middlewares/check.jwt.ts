import { NextFunction, Request, Response } from 'express';
import { ErrorResponse } from '../responses/error.response';
import jwt from "jsonwebtoken";
import { HttpStatusCode } from '../utils/http.status.code';
import { log } from '../config/logger.config';

declare global {
  namespace Express {
    interface Request {
      user?: any,
      metadata?: any
    }
  }
}

export class CheckJwt{
  public static async check(req: Request, res: Response, next: NextFunction): Promise<any>{
      try{
          const token = req.cookies?.accessToken || req.headers['authorization']?.split(' ')?.[1];
          if(!token || token == null) {
            return new ErrorResponse(res, HttpStatusCode.UNAUTHORIZED, [], "Access Denied / Unauthorized request");
          }
          const secret: string | any = process.env.JWT_ACCESS_TOKEN_SECRET_KEY;
          let verifiedUser = jwt.verify(token, secret);
          if(!verifiedUser){ 
            return new ErrorResponse(res, HttpStatusCode.UNAUTHORIZED, [], "Unauthorized request");
          }else{
            req.user = verifiedUser;
            req.body = req.body || {};
            req.body.data = req.body.data || {};
            req.body.data.user = verifiedUser;
            next();
          }

      }catch(error: any){
        log.error("Invalid user", error)
        return new ErrorResponse(res, HttpStatusCode.UNAUTHORIZED, [], error.message);
      }
  }
}