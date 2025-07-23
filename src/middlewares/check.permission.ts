import { Request, Response, NextFunction } from 'express';
import { UnauthorizedRequestException } from '../exceptions/errors/unauthorized.request.exception';
import { ForbiddenRequestException } from '../exceptions/errors/forbidden.request.exception';
import { log } from '../config/logger.config';
import Models from "../models";
import { hasPermission, hasRolePermission } from '../utils/user.helper';
import { toPascalCase } from '../utils/aggregate.functions.helper';
import { UsersService } from '../services/users.service';
import { Model } from 'sequelize-typescript';

export function checkPermission(moduleName: string, action: string){
    const usersService = new UsersService();

    return async(req: Request, res: Response, next: NextFunction) =>{
        try{
            if(!req.user){
                return next(new UnauthorizedRequestException());
            }
            const currentUser = await usersService.getById(req.user.id);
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
            const modelName = (Models as Record<string, any>)[modelKey];
            const Model = modelName && modelName !== 'undefined' ? modelName : (Models as Record<string, any>)[modelKey + 's'];
            console.log("Model Name:", Model);
            if(!Model){
                return next(new ForbiddenRequestException('Invalid model'));
            }
            if('assigned_to' in Model.getAttributes()){
                const assign_count = await Model.count({
                    where: {
                        assigned_to: req.user.id,
                    }
                });
                if(assign_count > 0){
                    if(action === 'read' || action === 'view' || action === 'change_field'){
                        return next();
                    }
                }
            }
            if('created_by' in Model.getAttributes()){
                const created_count = await Model.count({
                    where: {
                        created_by: req.user.id,
                    }
                });
                if(created_count > 0){
                    if(action === 'read' || action === 'view' ){
                        return next();
                    }
                }
            }
            return next(new ForbiddenRequestException('You do not have the required permission'));
        }catch(error: any){
            log.error("Error on checking permission", error);
            return next(error);
        }
    }
}