import { ConfigurationRepository } from "../repositories/configurations.repository";

export class ConfigurationService {
    constructor(private configurationRepository: ConfigurationRepository) {
    }
    public async index() {
        try {
            const result = await this.configurationRepository.index();
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async show(id: number) {
        try {
            const result = await this.configurationRepository.show(id);
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async create(data: any) {
        try {
            const result = await this.configurationRepository.create(data);
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async update(id: number, data: any) {
        try {
            const result = await this.configurationRepository.update(id, data);
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async delete(id: number) {
        try {
            const result = await this.configurationRepository.delete(id);
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
    public async configurationTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string) {
        try {
            const result = await this.configurationRepository.configurationTable(search, sortBy, sortOrder, limit, offset);
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
}