import { Request, Response, NextFunction } from 'express';
import User from '../models/user';
import { UnauthorizedRequestException } from '../exceptions/errors/unauthorized.request.exception';
import Company from '../models/company';
import Role from '../models/role';
import Permission from '../models/permission';
import { ForbiddenRequestException } from '../exceptions/errors/forbidden.request.exception';
import { log } from '../config/logger.config';
import { Module } from '../models/module';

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
                }, 
                include: [
                    {
                        model: Company,
                        attributes: ['id', 'name', 'is_admin_company']
                    },
                    {
                        model: Role,
                        attributes: ['id', 'name'],
                        as: 'roles',
                        through: {attributes: []},
                        include: [
                            {
                                model: Module,
                                attributes: ['id', 'name', 'parent_id'],
                                through:{ attributes: [] },
                                include: [
                                    { model: Module, as: 'parent', attributes: ['id', 'name', 'parent_id'] },
                                    { model: Module, as: 'child', attributes: ['id', 'name', 'parent_id']},
                                    {
                                        model: Permission,
                                        as:"permissions",
                                        attributes: ['id', 'name', 'parent_id'],
                                        through: {attributes: []},
                                        include: [
                                            { model: Permission, as: 'parent', attributes: ['id', 'name', 'parent_id'] },
                                            { model: Permission, as: 'child', attributes: ['id', 'name', 'parent_id']},
                                        ]
                                    }
                                ]
                            },
                        ]
                    },
                    {
                        model: Module,
                        attributes: ['id', 'name', 'parent_id'],
                        through:{ attributes: [] },
                        include: [
                            { model: Module, as: 'parent', attributes: ['id', 'name', 'parent_id'] },
                            { model: Module, as: 'child', attributes: ['id', 'name', 'parent_id']},
                            {
                                model: Permission,
                                as: 'user_permissions',
                                attributes: ['id', 'name', 'parent_id'],
                                through:{attributes: []},
                                include: [
                                    { model: Permission, as: 'parent', attributes: ['id', 'name', 'parent_id'] },
                                    { model: Permission, as: 'child', attributes: ['id', 'name', 'parent_id']},
                                ]
                            },
                        ]
                    },
                ]
            }) 
            if(!currentUser){
                return next(new UnauthorizedRequestException());
            }
            const plainCurrentUser = currentUser?.get({ plain: true });
            if(plainCurrentUser?.company?.is_admin_company === 'yes' && plainCurrentUser.is_super_admin){
                return next();
            }
            if(hasPermission(plainCurrentUser!.modules, moduleName, action) || hasRolePermission(plainCurrentUser!.roles, moduleName, action)){
                return next();
            }
            const ModuleModel = require(`../models/${toPascalCase(moduleName)}`).default;
            const record = await ModuleModel.findOne({
                where: {
                    id: req.params.id,
                }
            });
            if(!record){
                return next(new ForbiddenRequestException('Unknown record'));
            }
            if(record.assigned_to === req.user.id){
                return next();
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