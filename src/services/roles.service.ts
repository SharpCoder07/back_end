import { CreateRoleDto } from "../dto/roles/create.role.dto";
import { UpdateRoleDto } from "../dto/roles/update.role.dto";
import Role from "../models/role";
import { RolesRepository } from "../repositories/roles.repository";

export class RolesService{
    private readonly rolesRepository: RolesRepository;

    constructor(){
        this.rolesRepository = new RolesRepository();
    }

    public async getAll(attributes?: any[]): Promise<Role[] | any>{
        try {
            return await this.rolesRepository.findAll();
        } catch (error: any) {
            throw new Error(error); 
        }
    }

    public async store(attributes: CreateRoleDto): Promise<Role | any> {
        try {
            return await this.rolesRepository.create(attributes);
        } catch (error: any) {
            throw new Error(error); 
        }
    }

    public async getById(id: number | string): Promise<Role | any>{
        try {
            return await this.rolesRepository.findById(id);
        } catch (error: any) {
            throw new Error(error.message); 
        }
    } 

    public async getByName(name: string): Promise<Role | any>{
        try {
            return await this.rolesRepository.findByName(name);
        } catch (error: any) {
            throw new Error(error); 
        }    
    } 

    public async update(id: number | string, attributes: UpdateRoleDto): Promise<Role | any> {
        try {
            return await this.rolesRepository.update(id, attributes);
        } catch (error: any) {
            throw new Error(error); 
        }
    }
}