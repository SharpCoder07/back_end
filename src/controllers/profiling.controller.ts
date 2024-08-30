import { Request, Response } from "express";
import { ProfilingService } from "../services/profiling.service";
export class ProfilingController {

    constructor(protected profilingService: ProfilingService) {}
    async index(req: Request, res: Response) {
     try {
        const result = await this.profilingService.index(res);
        res.status(200).json({status: true, data: result});
        return res.json(result);
     } catch (error: Error | any) {
        return res.status(500).json({status: false, message: error.message});
     }
    }
}