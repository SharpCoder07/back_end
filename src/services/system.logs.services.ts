import { SystemLogsRepository } from "../repositories/system.logs.repository";

export class SystemLogsService {
    protected systemLogsRepository: SystemLogsRepository;
    constructor() {
        this.systemLogsRepository = new SystemLogsRepository();
    }

    public async index() {
        return await this.systemLogsRepository.index();
    }

}