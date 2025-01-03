import { Op } from "sequelize";
import { log } from "../config/logger.config";
import { CreateUserDto } from "../dto/users/create.user.dto";
import { UpdateUserDto } from "../dto/users/update.user.dto";
import Company from "../models/company";
import User from "../models/user";
import { BaseRepository } from "./base.repository";
import Role from "../models/role";
import Permission from "../models/permission";
import { Module } from "module";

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
                        attributes: ['id', 'name']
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
            const user = await User.create(
                {... attributes}
            );
            if(attributes.roles){
                await user.$set('roles', attributes.roles)
            }
            if(attributes.permissions){
                await user.$set('permissions', attributes.permissions)
            }
            return this.getById(user.id);
        }catch(error: any){
            log.error("Error in store user", error);
            throw new Error(error); 
        }
    }

    public async getById(id: number | string): Promise<User | any>{
        try{
            const user: User | any =  await User.findByPk(id, { 
                include: [
                    {
                        model: Company, 
                        attributes: ['id', 'name']
                    },
                    {
                        model: Role, 
                        attributes: ['id', 'name']
                    }
                ] 
            });
            if(!user){
                log.error("Unable to fetch user by id");
                throw new Error("Unable to fetch user by id");
            }
            return user;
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
                    }
                ] 
            });
        }catch(error: any){
            log.error("Error in fetch user by email:", error);
            throw new Error(error); 
        }
    }

    public async update(id: number | string, attributes: any): Promise<User> {
        try{
            const user = await this.getById(id);
            if (!user) {
                throw new Error('User not found');
            }
            const existingUser = await User.findOne({
                where: {
                    [Op.or]: [
                        { email: attributes.email, id: { [Op.ne]: id } },
                        { phone: attributes.phone, id: { [Op.ne]: id } },
                    ],
                },
            });
            if (existingUser) {
                log.error("Error in update user", existingUser);
                throw new Error("An unknown error due to email or phone is already in use!"); 
            }
            const result = await User.update(
                {
                    ...attributes
                },
                {
                    where: {id}
                }
            );
            if(result){
                if(attributes.roles){
                    await user.$set('roles', attributes.roles)
                }
                if(attributes.permissions){
                    await user.$set('permissions', attributes.permissions)
                }
                return user;
            }else{
                log.error("Error in update user. An unknown error!");
                throw new Error("An unknown error!");
            }
        }catch(error: any){
            log.error("Error in update user", error);
            throw new Error(error);
        }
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