import { ConfigurationRepository } from "../repositories/configurations.repository";

export class ConfigurationService {
    constructor(private configurationRepository: ConfigurationRepository) {
    }
    public async index(data: { type: string; id: number | any, name: string }) {
        return await this.configurationRepository.getCompanyModules(data);
    }

    public async show(id: number | any) {
        return await this.configurationRepository.show(id);

    }

    public async create(data: any) {
        return await this.configurationRepository.create(data);
    }

    public async update(id: number | any, data: any) {
        return await this.configurationRepository.update(id, data);
    }

    public async delete(id: number | any) {
        return await this.configurationRepository.delete(id);
    }
    public async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any, settingType:string) {
        return await this.configurationRepository.findAll(search, sortBy, sortOrder, limit, offset, filters, settingType);
    }
}