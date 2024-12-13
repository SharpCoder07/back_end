import { ModuleRepository } from "../repositories/module.repository";

export class ModuleService {
    protected moduleRepository: ModuleRepository;
    constructor() {
        this.moduleRepository = new ModuleRepository();
    }
    public async index() {
       try {
        return await  this.moduleRepository.index();
       } catch (error: Error | any) {
        throw new Error(error.message);
       }
    }
    public async show(id: number | any) {
       try {
        return await this.moduleRepository.show(id);
       } catch (error: Error | any) {
        throw new Error(error.message);
       }
    }
    public async create(data: any) {
       try {
        return await this.moduleRepository.create(data);
       } catch (error: Error | any) {
        throw new Error(error.message);
       }
    }
    public async update(id: number, data: any) {
       try {
        return await this.moduleRepository.update(id, data);
       } catch (error: Error | any) {
        throw new Error(error.message);
       }
    }
    public async destroy(id: number) {
       try {
        return await this.moduleRepository.destroy(id);
       } catch (error: Error | any) {
        throw new Error(error.message);
       }
    }
}