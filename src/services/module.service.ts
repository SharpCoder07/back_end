import { ModuleRepository } from "../repositories/module.repository";

export class ModuleService {
    protected moduleRepository: ModuleRepository;
    constructor() {
        this.moduleRepository = new ModuleRepository();
    }
    public async index() {
        return await  this.moduleRepository.index();
    }
}