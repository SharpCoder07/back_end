import { Op } from "sequelize";
import { log } from "../config/logger.config";
import Company from "../models/company";
import User from "../models/user";
import { BaseRepository } from "./base.repository";
import Role from "../models/role";
import Permission from "../models/permission";
import { Module } from "../models/module";
import { UserModulePermission } from "../models/user.module.permission";

export class UsersRepository extends BaseRepository<User>{
    public async get(attributes?: any[]): Promise<User[] | any>{
        try{
            const users = await User.findAll({ 
                include: [
                    {
                        model: Company, 
                        as: 'company',
                        attributes: ['id', 'name']
                    },
                    {
                        model: Role, 
                        attributes: ['id', 'name', 'parent_id']
                    },{
                        model: Permission,
                        attributes: ['id', 'name', 'parent_id']
                    },{
                        model: Module,
                        attributes: ['id', 'name', 'parent_id']
                    }
                ] 
            });
            return users;
        }catch(error: any){
            log.error("Error in fetching users", error);
            throw new Error(error); 
        }
    }

    public async store(attributes: any): Promise<User | any>{
        try{
            return await User.create(
                {... attributes}
            );
        }catch(error: any){
            log.error("Error in store user", error);
            throw new Error(error); 
        }
    }

    public async getById(id: number | string): Promise<User | any>{
        try{
            return await User.findByPk(id, { 
                include: [
                    {
                        model: Company, 
                        attributes: ['id', 'name']
                    },
                    {
                        model: Role, 
                        as: 'roles',
                        through: { attributes: [] },
                        attributes: ['id', 'name', 'parent_id'],
                    },
                    {
                        model: Module, 
                        as: 'modules',
                        through: { attributes: [] },
                        attributes: ['id', 'name', 'parent_id']
                    }
                ] 
            });
        }catch(error: any){
            log.error("Error in fetch user by id:", error);
            throw new Error(error); 
        }
    }

    public async getByEmail(email: string): Promise<User | any>{
        try{
            return await User.findOne({where: { email: email, status: 'active'}, 
                include: [
                    {
                        model: Company, 
                        attributes: ['id', 'name']
                    },
                    {
                        model: Role, 
                        as: 'roles',
                        through: { attributes: [] },
                        attributes: ['id', 'name', 'parent_id'],
                    },
                    {
                        model: Module, 
                        as: 'modules',
                        through: { attributes: [] },
                        attributes: ['id', 'name', 'parent_id']
                    }
                ] 
            });
        }catch(error: any){
            log.error("Error in fetch user by email:", error);
            throw new Error(error); 
        }
    }

    public async update(id: number | string, attributes: any): Promise<User | any> {
        try{
            return await User.update(
                {
                    ...attributes
                },
                {
                    where: {id}
                }
            );
        }catch(error: any){
            log.error("Error in update user", error);
            throw new Error(error);
        }
    }

    public async filleUserRoleAndModulePermission(data: User, attributes: any): Promise<any>{
        try{
            if(attributes.roles && attributes.roles.length > 0){
                await data.$set('roles', attributes.roles);
            }
            if(attributes.permissions && attributes.permissions.length > 0){
                const newPermissions: { permission_id: number; module_id: number }[] = attributes.permissions.flatMap((permission: { permission_id: number[]; module_id: number }) => 
                    permission.permission_id.map((id: number) => ({
                        permission_id: id,
                        module_id: permission.module_id
                    }))
                );
                if(newPermissions.length > 0){
                    const transaction = await data.sequelize?.transaction();
                    if (!transaction) {
                        throw new Error("Transaction could not be started");
                    }
                    try{
                        await UserModulePermission.destroy({ where: { user_id: data.id }, transaction });
                        for (const permission of newPermissions) {
                            await UserModulePermission.create({ user_id: data.id, module_id: permission.module_id, permission_id: permission.permission_id }, {transaction});                      
                        }
                        return await transaction.commit();
                    }catch(error: any){
                        await transaction.rollback();
                        log.error("Error in update user role & module permission", error);
                        throw new Error(error);
                    }
                }
            }else{
                await UserModulePermission.destroy({ where: { user_id: data.id } });
            }
        }catch(error: any){
            log.error("Error in update user and module permission", error);
            throw new Error(error);
        }
    }

    public async getByEmailOrPhoneNeId(id: number | string, email: string, phone: string | number): Promise<User | any>{
        return await User.findOne({
            where: {
                [Op.or]: [
                    { email: email, id: { [Op.ne]: id } },
                    { phone: phone, id: { [Op.ne]: id } },
                ],
            },
        });
    }
    public async destroy(id: number | string): Promise<number | any> {
        try {
            return await User.destroy({ where: { id } });
        } catch (error: any) {
            log.error('Error in delete user:', error);
            throw new Error(error.message);
        }
    }
}