import { plainToInstance } from "class-transformer";
import { CreateUserDto } from "../dto/users/create.user.dto";
import User from "../models/user";
import { UsersRepository } from "../repositories/users.repository";
import { NotFoundException } from "../exceptions/errors/not.found.exception";
import { UpdateUserDto } from "../dto/users/update.user.dto";
import { BadRequestException } from "../exceptions/errors/bad.request.exception";
import bcrypt from "bcrypt";
import config from "../config/config";

export class UsersService{
    private readonly usersRepository: UsersRepository;

    constructor(){
        this.usersRepository = new UsersRepository();
    }

    public async getAll(attributes?: any[]): Promise<User[] | any>{
        try {
            const response = await this.usersRepository.get();
console.log('Raw Sequelize response:', response);
console.log('Plain objects:', response.map((user: User) => user.get({ plain: true })));



            if (response.length > 0) {
                const users = response.map(
                    (user: User) => plainToInstance(User, user.get({ plain: true }), {
                        enableCircularCheck: true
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
                return plainToInstance(User, user, {excludeExtraneousValues: true});
            } else {
                throw new NotFoundException("Some error occured");
            }
        } catch (error: any) {
            throw new Error(error); 
        }
    }

    public async getById(id: number | string): Promise<User | any>{
        try {
            return await this.usersRepository.getById(id);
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
            return await this.usersRepository.update(id, attributes);
        } catch (error: any) {
            throw new Error(error); 
        }
    }
}