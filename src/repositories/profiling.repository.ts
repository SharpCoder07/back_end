import  Profiling  from "../models/Profiling";
export class ProfilingRepository {
    async index() {
        try {
            return await Profiling.findAll();
        } catch (error: Error | any) {
            throw new Error(`Error fetching profiling data: ${error.message}`);
        }
    }
}