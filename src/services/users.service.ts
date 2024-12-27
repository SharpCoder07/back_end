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

export class UsersService{
    private readonly usersRepository: UsersRepository;

    constructor(){
        this.usersRepository = new UsersRepository();
    }

    public async getAll(attributes?: any[]): Promise<User[] | any>{
        try {
            const response = await this.usersRepository.get();
            if (response.length > 0) {
                const users = response.map(
                    (user: User) => plainToInstance(UserDto, user.get({ plain: true }), {
                        enableCircularCheck: true,
                        // excludeExtraneousValues: true
                    })
                );
                return users;
            }else{
                throw new NotFoundException("No users");
            }
        } catch (error: any) {
            throw new Error(error); 
        }
    }

    public async store(attributes: CreateUserDto): Promise<User | any> {
        try {
            console.log(config.SALT_ROUND);
            const existingUser = await this.getByEmail(attributes.email);
            if (existingUser) {
                throw new BadRequestException("Email already registered.")
            }
            attributes.password = await bcrypt.hash(attributes.password, config.SALT_ROUND!);
            const user = await this.usersRepository.store(attributes);
            if (user) {
                return plainToInstance(UserDto, user, {excludeExtraneousValues: true});
            } else {
                throw new NotFoundException("Some error occured");
            }
        } catch (error: any) {
            throw new Error(error); 
        }
    }

    public async getById(id: number | string): Promise<User | any>{
        try {
            const user = await this.usersRepository.getById(id);
            return plainToInstance(UserDto, user.get({ plain: true }));
        } catch (error: any) {
            throw new Error(error); 
        }
    } 

    public async getByEmail(email: string): Promise<User | any>{
        try {
            return await this.usersRepository.getByEmail(email);
        } catch (error: any) {
            throw new Error(error); 
        }    
    }

    public async update(id: number | string, attributes: UpdateUserDto): Promise<User | any> {
        try {
            console.log("all attribs" , attributes);
            const user = await this.usersRepository.update(id, attributes);
            return plainToInstance(UserDto, user.get({ plain: true }));
        } catch (error: any) {
            throw new Error(error); 
        }
    }
}