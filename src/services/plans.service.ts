import { PlansRepository } from "../repositories/plans.repository";

export class PlansService {
    protected plansRepository: PlansRepository;
    constructor() {
        this.plansRepository = new PlansRepository();
    }
    public async index( search: string, limit: number, offset: number, sortBy: string, sortOrder: string) {
        try {
            return await this.plansRepository.planTable( search, limit, offset, sortBy, sortOrder);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async show(id: number) {
        try {
            return await this.plansRepository.show(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async create(data: any) {
        try {
            return await this.plansRepository.create(data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any) {
        try {
            return await this.plansRepository.update(id, data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async destroy(id: number) {
        try {
            return await this.plansRepository.destroy(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
}