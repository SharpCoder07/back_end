import { ConfigurationRepository } from "../repositories/configurations.repository";

export class ConfigurationService {
    constructor(private configurationRepository: ConfigurationRepository) {
    }
    public async index() {
        return await this.configurationRepository.index();
    }

    public async show(id: number) {
        return await this.configurationRepository.show(id);

    }

    public async create(data: any) {
        return await this.configurationRepository.create(data);
    }

    public async update(id: number, data: any) {
        return await this.configurationRepository.update(id, data);
    }

    public async delete(id: number) {
        return await this.configurationRepository.delete(id);
    }
    public async configurationTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        return await this.configurationRepository.configurationTable(search, sortBy, sortOrder, limit, offset, filters);
    }
    public async getConfigurationByModules() {
        return await this.configurationRepository.getConfigurationByModules();
    }
}