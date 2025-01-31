import { Op } from "sequelize";
import { log } from "../config/logger.config";
import Company from "../models/company";
import User from "../models/user";
import { BaseRepository } from "./base.repository";
import Role from "../models/role";
import Permission from "../models/permission";
import { Module } from "../models/module";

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