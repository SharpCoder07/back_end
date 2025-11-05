import { CallLogsRepository } from "../repositories/calllogs.repository";
import { log } from "../config/logger.config";
import { CountService } from "./count.service";
import { ChartService } from "./chart.service";
import CallLogs from "../models/call.logs";

export class CallLogsService {
    private repository: CallLogsRepository;
    private countService: CountService;
    private chartService: ChartService;
    constructor() {
        this.repository = new CallLogsRepository();
        this.countService = new CountService(CallLogs);
        this.chartService = new ChartService(CallLogs);
    }
    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string): Promise<any> {
        try {
            return await this.repository.findAll(search, limit, offset, sortBy, sortOrder);
        } catch (error: Error | any) {
            log.error("Error in CallLogsService index method", error);
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<any> {
        try {
            return await this.repository.create(data);
        } catch (error: Error | any) {
            log.error("Error in CallLogsService create method", error);
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any): Promise<any> {
        try {
            return await this.repository.update(id, data);
        } catch (error: Error | any) {
            log.error("Error in CallLogsService update method", error);
            throw new Error(error.message);
        }
    }

    public async show(id: number): Promise<any> {
        try {
            return await this.repository.show(id);
        } catch (error: Error | any) {
            log.error("Error in CallLogsService show method", error);
            throw new Error(error.message);
        }
    }
    public async destroy(id: number): Promise<any> {
        try {
            return await this.repository.destroy(id);
        } catch (error: Error | any) {
            log.error("Error in CallLogsService destroy method", error);
            throw new Error(error.message);
        }
    }
    public async findByTypeAndTypeId(type: string, id: number): Promise<any> {
        try {
            return await this.repository.findByTypeAndTypeId(type, id);
        } catch (error: Error | any) {
            log.error("Error in CallLogsService findByTypeAndTypeId method", error);
            throw new Error(error.message);
        }
    }

    public async counts(params: any): Promise<any> {
        try {
            const userField = "called_by";
            const statusList = ['connected', 'disconnected', 'not_reachable', 'invalid_no'];
            const chartData = await this.chartService.generateChartData({ userId: params.userId, filter: params.filter, statusList, userField });
            const countData =  await this.countService.getCounts({ ...params, statusList, userField });
            // const pieChart = await this.chartService.generatePieChartData({ userId: params.userId, filter: params.filter, statusList, userField });
            return { ...countData, weekChart: chartData, monthChart: chartData,  };
        } catch (error: any) {
            log.error("Error in CallLogsService counts method", error);
            throw new Error(error.message);
        }
    }

}