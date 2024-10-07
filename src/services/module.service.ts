import { ModuleRepository } from "../repositories/module.repository";

export class ModuleService {
    protected moduleRepository: ModuleRepository;
    constructor() {
        this.moduleRepository = new ModuleRepository();
    }
    public async index() {
        return await  this.moduleRepository.index();
    }
    public async show(id: number | any) {
        return await this.moduleRepository.show(id);
    }
    public async create(data: any) {
        return await this.moduleRepository.create(data);
    }
}