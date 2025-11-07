import { ProfilingRepository } from "../repositories/profiling.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION, profilingStatus } from "../utils/enum.data";
import { ProductService } from "./product.service";
import { log } from '../config/logger.config';
import { Profiling } from "../models/profiling";
import { BaseService } from "./base.service";
import { EntityTagService } from "./entity.tag.service";
import { CountService } from "./count.service";
import { ChartService } from "./chart.service";

const entityTagService = new EntityTagService();

export class ProfilingService {
    private readonly module = 'profiling';
    protected productService = new ProductService();
    protected logsService: SystemLogsService
    protected repository: ProfilingRepository;
    protected countService: CountService;
    protected chartService: ChartService;

    constructor() {
        this.logsService = new SystemLogsService();
        this.productService = new ProductService();
        this.repository = new ProfilingRepository();
        this.countService = new CountService(Profiling);
        this.chartService = new ChartService(Profiling);
    }

    public async show(id: number) {
        return await this.repository.show(id);
    }
    public async create(data: any) {
        try {
            const { tags = [] } = data;
            const result = await this.repository.create({ ...data, assigned_by: data.assigned_to ? data.user.id : null, fv_assigned_by: data.fv_assigned_to ? data.user.id : null });
            if (!result) {
                throw new Error("Profiling not created");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: result.id,
                    action: ACTION.CREATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Profiling created successfully.'
                }

                await this.logsService.create(logData);
            }
            await entityTagService.deleteByEntityId(result.id, this.module, data);

            if (data?.tags && Array.isArray(data?.tags) && data?.tags?.length > 0) {
                const tagData = tags.map((tagId: number) => ({
                    entity_type: this.module,
                    entity_id: result.id,
                    tag_id: tagId
                }));
                tagData.ipAddress = data.ipAddress;
                tagData.userAgent = data.userAgent;
                tagData.user = data.user;
                await entityTagService.bulkCreate(tagData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in ProfilingService create method", error);
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any) {
        try {
            const result = await this.repository.update(id, { ...data, assigned_by: data.assigned_to ? data.user.id : null, fv_assigned_by: data.fv_assigned_to ? data.user.id : null });
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Profiling id: ' + id + ' updated successfully.'
                }
                await this.logsService.create(logData);

            }
            await entityTagService.deleteByEntityId(id, this.module, data);
            if (data?.tags && Array.isArray(data.tags) && data.tags.length > 0) {
                const tagData = data.tags.map((tagId: number) => ({
                    entity_type: this.module,
                    entity_id: id,
                    tag_id: tagId,
                }));
                tagData.ipAddress = data.ipAddress;
                tagData.userAgent = data.userAgent;
                tagData.user = data.user;
                await entityTagService.bulkCreate(tagData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in ProfilingService update method", error);
            throw new Error(error.message);
        }

    }
    public async delete(id: number, data: any) {
        try {
            const result = await this.repository.delete(id);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: result || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Profiling id: ' + id + ' deleted successfully.'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in ProfilingService delete method", error);
            throw new Error(error.message);
        }

    }
    public async uploadFile(file: Express.Multer.File, data: any) {
        try {
            const result = await this.repository.uploadFile(file, data);
            if (!result) {
                return false;
            } else {
                for (const item of result) {
                    const logData = {
                        actioned_by: data.user.id,
                        type: this.module,
                        type_id: item.id,
                        action: ACTION.UPLOAD,
                        data: item || {},
                        ip_address: data.ipAddress,
                        user_agent: data.userAgent,
                        message: 'Profiling uploaded successfully.'
                    }
                    await this.logsService.create(logData);
                }
            }
            return result;
        } catch (error: any) {
            log.error("Error in ProfilingService uploadFile method", error);
            throw new Error(error.message);
        }
    }
    public async findAll(attributes: any) {
        return await this.repository.findAll(attributes);
    }

    public async changeStatus(id: number, data: any) {
        try {
            const result = await this.repository.changeStatus(id, data);
            if (!result) return false;

            // Log the status change
            await this.logsService.create({
                actioned_by: data.user.id,
                type: this.module,
                type_id: result.id,
                action: ACTION.UPDATE,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: `Profiling id: ${id} status changed to: ${data.status}`
            });

            return result;
        } catch (error: any) {
            log.error("Error in changeStatus:", error);
            throw new Error(error.message);
        }
    }

    /**
     * Assigns a profiling to a user.
     *
     * @param {number} id - The ID of the profiling to assign.
     * @param {any} data - The data containing user and assignment details.
     * @returns {Promise<any>} The result of the assignment operation.
     */
    public async assignProfilingToUser(id: number, data: any) {
        try {
            const result = await this.repository.assignProfilingToUser(id, data);
            if (!result) return null;
            await this.logsService.create({
                actioned_by: data.user.id,
                type: this.module,
                type_id: result.id,
                action: ACTION.ASSIGN,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: `Profiling id: ${id} assigned to ${data.assigned_to}` + 'by ' + data.assigned_by
            });
            return result;
        } catch (error: any) {
            log.error("Error in assignProfilingToUser:", error);
            throw new Error(error.message);
        }
    }

    /**
     * Assigns a field visit profiling to a user.
     *
     * @param {number} id - The ID of the profiling to assign.
     * @param {any} data - The data containing user and assignment details.
     * @returns {Promise<any>} The result of the assignment operation.
     */
    public async fvAssignProfilingToUser(id: number, data: any) {
        try {
            const result = await this.repository.fvAssignProfilingToUser(id, data);
            if (!result) return null;
            await this.logsService.create({
                actioned_by: data.user.id,
                type: this.module,
                type_id: result.id,
                action: ACTION.FVASSIGN,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: `Profiling id: ${id} field visit assigned to ${data.fv_assigned_to}` + 'by ' + data.fv_assigned_by
            });
            return result;
        } catch (error: any) {
            log.error("Error in assignProfilingToUser:", error);
            throw new Error(error.message);
        }
    }

    public getListByField = async (searchTerm: string, fieldName: string) => {
        try {
            const model = Profiling;
            return await BaseService.getListByField(model, searchTerm, fieldName);
        } catch (error: any) {
            log.error("Error in getListByField:", error);
            throw new Error(error.message);
        }
    }


    /**
     * Description placeholder
     *
     * @async
     * @param {any} params
     */
    public getCompanies = async (params: any) => {
        try {
            // Provide default values for sortBy and sortOrder if not needed
            return await this.repository.getCompanies(params);
        } catch (error: any) {
            log.error("Error in getCompanies:", error);
            throw new Error(error.message);
        }
    }

    public counts = async (params: any) => {
        try {
            const statusList = ["verified", "unverified", "convert"];
            const chartData = await this.chartService.generateChartData({...params, statusList});
            const countData = await this.countService.getCounts({...params, statusList});
             const pieChart = await this.chartService.generatePieChartData({ userId: params.userId, filter: params.filter, statusList:profilingStatus });
             return { ...countData, pieChart, monthChart: chartData };
        } catch (error: any) {
            log.error("Error in counts:", error);
            throw new Error(error.message);
        }
    }
}