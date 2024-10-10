import { CreateUserDto } from "../dto/users/create.user.dto";
import User from "../models/user";
import { UsersRepository } from "../repositories/users.repository";

export class UsersService{
    private readonly usersRepository: UsersRepository;

    constructor(){
        this.usersRepository = new UsersRepository();
    }

    public async getAll(attributes?: any[]): Promise<User[] | any>{
        try {
            return await this.usersRepository.get();
        } catch (error: any) {
            throw new Error(error.message); 
        }
    }

    public async store(attributes: CreateUserDto): Promise<User | any> {
        try {
            return await this.usersRepository.store(attributes);
        } catch (error: any) {
            throw new Error(error.message); 
        }
    }

    public async getById(id: number | string): Promise<User | any>{
        try {
            return await this.usersRepository.getById(id);
        } catch (error: any) {
            throw new Error(error.message); 
        }
    } 

    public async getByEmail(email: string): Promise<User | any>{
        try {
            return await this.usersRepository.getByEmail(email);
        } catch (error: any) {
            throw new Error(error.message); 
        }    
    } 
}