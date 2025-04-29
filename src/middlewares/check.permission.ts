import { Request, Response, NextFunction } from 'express';
import { UnauthorizedRequestException } from '../exceptions/errors/unauthorized.request.exception';
import { ForbiddenRequestException } from '../exceptions/errors/forbidden.request.exception';
import { log } from '../config/logger.config';
import Models from "../models";

export function checkPermission(moduleName: string, action: string){
    return async(req: Request, res: Response, next: NextFunction) =>{
        try{
            if(!req.user){
                return next(new UnauthorizedRequestException());
            }
            const currentUser = await Models.User.findOne({ 
                where: {
                    id: req.user.id,
                    status: 'active', 
                }, 
                include: [
                    {
                        model: Models.Company,
                        attributes: ['id', 'name', 'is_admin_company']
                    },
                    {
                        model: Models.Role,
                        attributes: ['id', 'name'],
                        as: 'roles',
                        through: {attributes: []},
                        include: [
                            {
                                model: Models.Module,
                                attributes: ['id', 'name', 'parent_id'],
                                through:{ attributes: [] },
                                include: [
                                    { model: Models.Module, as: 'parent', attributes: ['id', 'name', 'parent_id'] },
                                    { model: Models.Module, as: 'child', attributes: ['id', 'name', 'parent_id']},
                                    {
                                        model: Models.Permission,
                                        as:"permissions",
                                        attributes: ['id', 'name', 'parent_id'],
                                        through: {attributes: []},
                                        include: [
                                            { model: Models.Permission, as: 'parent', attributes: ['id', 'name', 'parent_id'] },
                                            { model: Models.Permission, as: 'child', attributes: ['id', 'name', 'parent_id']},
                                        ]
                                    }
                                ]
                            },
                        ]
                    },
                    {
                        model: Models.Module,
                        attributes: ['id', 'name', 'parent_id'],
                        through:{ attributes: [] },
                        include: [
                            { model: Models.Module, as: 'parent', attributes: ['id', 'name', 'parent_id'] },
                            { model: Models.Module, as: 'child', attributes: ['id', 'name', 'parent_id']},
                            {
                                model: Models.Permission,
                                as: 'user_permissions',
                                attributes: ['id', 'name', 'parent_id'],
                                through:{attributes: []},
                                include: [
                                    { model: Models.Permission, as: 'parent', attributes: ['id', 'name', 'parent_id'] },
                                    { model: Models.Permission, as: 'child', attributes: ['id', 'name', 'parent_id']},
                                ]
                            },
                        ]
                    },
                ]
            }) 
            if(!currentUser){
                return next(new UnauthorizedRequestException());
            }
            req.user = currentUser?.get({ plain: true });
            if(req.user?.company?.is_admin_company === 'yes' && req.user.is_super_admin){
                return next();
            }
            if(hasPermission(req.user!.modules, moduleName, action) || hasRolePermission(req.user!.roles, moduleName, action)){
                return next();
            }
            const modelKey = toPascalCase(moduleName);
            const Model = (Models as Record<string, any>)[modelKey];
            console.log("Route path:", req.originalUrl, "Module Name:", moduleName);

            if(!Model){
                return next(new ForbiddenRequestException('Invalid module model'));
            }
            if('assigned_to' in Model.getAttributes()){
                const assign_count = await Model.count({
                    where: {
                        assigned_to: req.user.id,
                    }
                });
                if(assign_count > 0){
                    return next();
                }
            }
            return next(new ForbiddenRequestException('You do not have the required permission'));
        }catch(error: any){
            log.error("Error on checking permission", error);
            return next(error);
        }
    }
}

export function hasPermission(modules: object[] | any[], moduleName: string, permissionName: string): boolean{
    if(modules?.length > 0){
        return modules.some(module => 
            module.name === moduleName &&
            (module.user_permissions?.some((permission: any) => permission.name === permissionName) ||
            module.permissions?.some((permission: any) => permission.name === permissionName))
        );
    }else{
        return false;
    }
}

export function hasRolePermission(roles: object[] | any[], moduleName: string, permissionName: string): boolean{
    if(roles?.length > 0){
        return roles.some(role => 
            role.modules?.some((module: any) => 
                module.name === moduleName &&
                (module.user_permissions?.some((permission: any) => permission.name === permissionName) ||
                module.permissions?.some((permission: any) => permission.name === permissionName))
            )
        );
    }else{
        return false;
    }
}

function toPascalCase(str: string): string {
  return str
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');
}