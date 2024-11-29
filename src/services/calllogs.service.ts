import { CallLogsRepository } from "../repositories/calllogs.repository";

export class CallLogsService {
    private repository: CallLogsRepository;
    constructor() {
        this.repository = new CallLogsRepository();
    }
    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string): Promise<any> {
        try {
            return await this.repository.callLogsTable(search, limit, offset, sortBy, sortOrder);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<any> {
        try {
            return await this.repository.create(data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any): Promise<any> {
        try {
            return await this.repository.update(id, data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async show(id: number): Promise<any> {
        try {
            return await this.repository.show(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async destroy(id: number): Promise<any> {
        try {
            return await this.repository.destroy(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async findByTypeAndTypeId(type: string, id: number): Promise<any> {
        try {
            return await this.repository.findByTypeAndTypeId(type, id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

}