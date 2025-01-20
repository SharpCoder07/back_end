import { Request, Response, NextFunction } from 'express';
import User from '../models/user';
import { UnauthorizedRequestException } from '../exceptions/errors/unauthorized.request.exception';
import Company from '../models/company';
import Role from '../models/role';
import Permission from '../models/permission';
import { ForbiddenRequestException } from '../exceptions/errors/forbidden.request.exception';
import { log } from '../config/logger.config';

export function checkPermission(moduleName: string, action: string){
    return async(req: Request, res: Response, next: NextFunction) =>{
        try{
            if(!req.user){
                return next(new UnauthorizedRequestException());
            }
            const currentUser = await User.findOne({ 
                where: {
                    id: req.user.id,
                    status: 'active', 
                    is_verified: true
                }, 
                include: [
                    {
                        model: Company,
                        attributes: ['id', 'name', 'is_admin_company']
                    },
                    {
                        model: Role,
                        attributes: ['id', 'name'],
                        include: [{
                            model: Permission,
                            attributes: ['id', 'name', 'module']
                        }]
                    },
                    {
                        model: Permission, 
                        attributes: ['id', 'name', 'module']
                    }
                ]
            })
            if(!currentUser){
                return next(new UnauthorizedRequestException    ());
            }
            const plainCurrentUser = currentUser?.get({ plain: true });
            if(plainCurrentUser?.company?.is_admin_company === 'yes' && isRole(plainCurrentUser.roles, 'superadmin')){
                return next();
            }
             if(hasUserPermission(plainCurrentUser?.permissions!, moduleName, action) || hasUserRolePermission(plainCurrentUser?.roles!, moduleName, action)){
                return next();
            }
            return next(new ForbiddenRequestException('You do not have the required permission'));
        }catch(error: any){
            log.error("Error on checking permission", error);
            return next(error);
        }

    }
}
export function hasUserPermission(data: object[] | any[], moduleName: string, permissionName: string): boolean{
    if(data){
        return data.some(permission => permission.module === moduleName && permission.name === permissionName)
    }else{
        return false;
    }
}

export function hasUserRolePermission(data: object[] | any[], moduleName: string, permissionName: string): boolean{
    if(data){
        return data.some(role =>
            role.permissions?.some((permission: { module: string; name: string; }) =>
                permission.module === moduleName && permission.name === permissionName
            )
        );
    }else{
        return false;
    }
}

export function isRole(data: object[] | any[], rolename: string): boolean{
    if(data){
        return data.some((role) => role.name === rolename);
    }else{
        return false;
    }
}