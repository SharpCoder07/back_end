import { CreateUserDto } from "../dto/users/create.user.dto";
import User from "../models/user";
import { UserRepository } from "../repositories/user.repository";

export class UsersService{
    private readonly userRepository: UserRepository;

    constructor(){
        this.userRepository = new UserRepository();
    }

    public async getAll(attributes?: any[]): Promise<User[] | any>{
        try {
            return await this.userRepository.get();
        } catch (error: any) {
            console.error("Error in fetching users:", [error]);
            throw new Error(error.message); 
        }
    }

    public async store(attributes: CreateUserDto): Promise<User | any> {
        try {
            return await this.userRepository.store(attributes);
        } catch (error: any) {
            console.error("Error in store user:", [error]);
            throw new Error(error.message); 
        }
    }

    public async getById(id: number | string): Promise<User | any>{
        try {
            return await this.userRepository.getById(id);
        } catch (error: any) {
            console.error("Error in fetch user by id:", [error]);
            throw new Error(error.message); 
        }
    } 

    public async getByEmail(email: string): Promise<User | any>{
        try {
            return await this.userRepository.getByEmail(email);
        } catch (error: any) {
            console.error("Error in fetch user by email:", [error]);
            throw new Error(error.message); 
        }    
    } 
}