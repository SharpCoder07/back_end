import { ProfilingRepository } from "../repositories/profiling.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";
import { LeadService } from "./lead.service";
import { ProductService } from "./product.service";
import { log } from '../config/logger.config';
import { Lead } from "../models/lead";
import { Profiling } from "../models/profiling";
import { BaseService } from "./base.service";
export class ProfilingService {
    private readonly module = 'profiling';
    protected productService = new ProductService();
    protected logsService: SystemLogsService
    protected leadService = new LeadService();
    protected repository: ProfilingRepository;

    constructor() {
        this.logsService = new SystemLogsService();
        this.productService = new ProductService();
        this.repository = new ProfilingRepository();
    }

    public async show(id: number) {
        return await this.repository.show(id);
    }
    public async create(data: any) {
        try {
            const result = await this.repository.create({...data, assigned_by: data.user.id, fv_assigned_by: data.user.id });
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
            return result;
        } catch (error: any) {
            log.error("Error in ProfilingService create method", error);
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any) {
        try {
            const result = await this.repository.update(id, {...data, assigned_by: data.user.id, fv_assigned_by: data.user.id });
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
            const result = await this.repository.changeStatus(id, data.status);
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
            if (result.status === "convert") {
                await this.handleVerifiedStatus(result, data);
            }

            return result;
        } catch (error: any) {
            log.error("Error in changeStatus:", error);
            throw new Error(error.message);
        }
    }

    private async handleVerifiedStatus(result: any, data: any) {
        const product = await this.productService.findByName(result.product_name || '');

        if (!product) {
            await this.logsService.create({
                actioned_by: data.user.id,
                type: this.module,
                type_id: result.id,
                action: ACTION.CONVERT,
                data: {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: `Product: ${result.product_name} not found for lead id: ${result.id}`
            });

        }
        const existlead = await Lead.findOne({ where: { email: result.email, phone: result.phone, name: result.name, company: result.company } });

        if (!existlead) {
            const leadData = {
                name: result.name,
                email: result.email,
                phone: result.phone,
                company: result.company,
                value: null,
                department: result.department,
                designation: result.designation,
                website: null,
                address: result.address,
                zipcode: result.zipcode,
                city: result.city,
                state: result.state,
                country: result.country,
                source: result.source,
                assigned_to: null,
                assigned_by: null,
                status: 'open',
                employee_count: result.employee_count || null,
                product_id: product.id || null,
                ipAddress: data.ipAddress,
                userAgent: data.userAgent,
                user: {
                    id: data.user.id
                }
            };
            await this.leadService.create(leadData);
        }
        return;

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

    public getListByField = async (searchTerm: string, nameField: string) => {
        try {
            const model = Profiling;
            return await BaseService.getListByField(model, searchTerm, nameField);
        } catch (error: any) {
            log.error("Error in getListByField:", error);
            throw new Error(error.message);
        }
    }

    
    /**
     * Description placeholder
     *
     * @async
     * @param {string} searchTerm 
     * @param {number} limit 
     * @param {number} offset 
     * @returns {unknown} 
     */
    public getCompanies = async (searchTerm: string, limit: number, offset: number) => {
        try {
            // Provide default values for sortBy and sortOrder if not needed
            return await this.repository.getCompanies(searchTerm, limit, offset, 'company', 'DESC');
        } catch (error: any) {
            log.error("Error in getCompanies:", error);
            throw new Error(error.message);
        }
    }
}