import { plainToInstance } from "class-transformer";
import { CreateUserDto } from "../dto/users/create.user.dto";
import User from "../models/user";
import { UsersRepository } from "../repositories/users.repository";
import { NotFoundException } from "../exceptions/errors/not.found.exception";
import { UpdateUserDto } from "../dto/users/update.user.dto";
import { BadRequestException } from "../exceptions/errors/bad.request.exception";
import bcrypt from "bcrypt";
import config from "../config/config";
import { UserDto } from "../dto/users/user.dto";
import { ACTION } from "../utils/enum.data";
import { SystemLogsService } from "./system.logs.services";
import { log } from "../config/logger.config";

export class UsersService{
    private module = 'user';
    private readonly usersRepository: UsersRepository;
    protected logService: SystemLogsService;

    constructor(){
        this.usersRepository = new UsersRepository();
        this.logService = new SystemLogsService();
    }

    public async getAll(attributes?: any[]): Promise<User[] | any>{
        try {
            const response = await this.usersRepository.get();
            if (response.length > 0) {
                const users = response.map(
                    (user: User) => plainToInstance(UserDto, user.get({ plain: true }), {
                        enableCircularCheck: true,
                    })
                );
                return users;
            }else{
                log.error("Error in get all users due to no users found");
                throw new NotFoundException("No users");
            }
        } catch (error: any) {
            log.error("Error in get all users", error);
            throw new Error(error); 
        }
    }

    public async store(attributes: CreateUserDto): Promise<User | any> {
        try {
            const existingUser = await this.getByEmail(attributes.email);
            if (existingUser) {
                throw new BadRequestException("Email already registered.")
            }
            attributes.password = await bcrypt.hash(attributes.password, config.SALT_ROUND!);
            const user = await this.usersRepository.store(attributes);
            if(attributes.roles){
                await user.$set('roles', attributes.roles)
            }
            if(attributes.permissions && attributes.permissions.length > 0){
                for(const permission of attributes.permissions){
                    for (const permId of permission.permission_id) {
                        await user.$add("permissions", permId, { through: { module_id: permission.module_id} });
                    }
                }
            }
            if (user) {
                const logData = {
                    actioned_by: attributes.user?.id || '',
                    type: this.module,
                    type_id: user.id || null,
                    action: ACTION.CREATE,
                    data: attributes || {},
                    ip_address: attributes.ipAddress,
                    user_agent: attributes.userAgent,
                    message: 'User created successfully'
                };
                await this.logService.create(logData);

                return plainToInstance(UserDto, user, {excludeExtraneousValues: true});
            } else {
                log.error("Error in store user due to some error occured");
                throw new NotFoundException("Some error occured");
            }
        } catch (error: any) {
            log.error("Error in store user", error);
            throw new Error(error); 
        }
    }

    public async getById(id: number | string): Promise<User | any>{
        try {
            return await this.usersRepository.getById(id);
        } catch (error: any) {
            log.error("Error in get user by id", error);
            throw new Error(error); 
        }
    } 

    public async getByEmail(email: string): Promise<User | any>{
        try {
            return await this.usersRepository.getByEmail(email);
        } catch (error: any) {
            log.error("Error in get user by email", error);
            throw new Error(error); 
        }    
    }

    public async update(id: number | string, attributes: UpdateUserDto): Promise<User | any> {
        try {
            const existingUser = await this.usersRepository.getByEmailOrPhoneNeId(id, attributes.email, attributes.phone);
            if (existingUser) {
                log.error("Error in update user", existingUser);
                throw new Error("An unknown error due to email or phone is already in use!"); 
            }

            const [affectedRowsCount] = await this.usersRepository.update(id, attributes);
            if(affectedRowsCount > 0){
                const user = await this.getById(id);
                if (!user) {
                    console.error(`CRITICAL ERROR: User with ID ${id} DOES NOT EXIST in the database!`);
                    throw new Error(`User with ID ${id} not found in the database.`); 
                }
                if(attributes.roles && attributes.roles.length > 0){
                    await user.$set('roles', attributes.roles)
                }
                if(attributes.permissions && attributes.permissions.length > 0){
                    await user.$set("permissions", []);
                    for(const permission of attributes.permissions){
                        for (const permId of permission.permission_id) {
                            await user.$add("permissions", permId, { through: { module_id: permission.module_id} });
                        }
                    }
                }
                const logData = {
                    actioned_by: attributes.user.id,
                    type: this.module,
                    type_id: user.id,
                    action: ACTION.UPDATE,
                    data: attributes || {},
                    ip_address: attributes.ipAddress,
                    user_agent: attributes.userAgent,
                    message: 'User updated successfully'
                };
                await this.logService.create(logData);
                return await this.getById(id);;
            }else{
                log.error("Error in update user due to some issue!");
                throw new Error("Error in update user due to some issue!")
            }
        } catch (error: any) {
            log.error("Error in update user", error);
            throw new Error(error); 
        }
    }
}