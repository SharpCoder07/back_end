import { ProfilingRepository } from "../repositories/profiling.repository";
export class ProfilingService {
    constructor(protected repository: ProfilingRepository) {}

    async index(res: any) {
       try {
        const result = await this.repository.index();
        return result;
       } catch (error) {

       }
    }
}