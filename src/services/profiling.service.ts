import { LeadRepository } from "../repositories/lead.repository";
import { ProfilingRepository } from "../repositories/profiling.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";
import { LeadService } from "./lead.service";
import { ProductService } from "./product.service";
import { log } from '../config/logger.config';
export class ProfilingService {
    private readonly module = 'profiling';
    protected productService = new ProductService();
    protected logsService: SystemLogsService
    protected leadService = new LeadService(new LeadRepository());

    constructor(protected repository: ProfilingRepository) {
        this.logsService = new SystemLogsService();
        this.productService = new ProductService();

    }

    public async show(id: number) {
        return await this.repository.show(id);

    }
    public async create(data: any, ipAddress: string, userAgent: string, userId: number) {
        const result = await this.repository.create(data);
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: result.id,
            action: ACTION.CREATE,
            data: data || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Profiling created successfully.'
        }

        await this.logsService.create(logData);
        return result;
    }
    public async update(id: number, data: any, ipAddress: string, userAgent: string, userId: number) {
        const result = await this.repository.update(id, data);
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: id,
            action: ACTION.UPDATE,
            data: data || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Profiling updated successfully.'
        }

        await this.logsService.create(logData);
        return result;

    }
    public async delete(id: number, ipAddress: string, userAgent: string, userId: number) {
        const result = await this.repository.delete(id);
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: id,
            action: ACTION.DELETE,
            data: result || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Profiling id: ' + id + ' deleted successfully.'
        }

        await this.logsService.create(logData);
        return result;

    }
    public async uploadFile(filePath: string, ipAddress: string, userAgent: string, userId: number) {
        const result = await this.repository.uploadFile(filePath);
        const logData = {
            actioned_by: userId,
            type: this.module,
            action: ACTION.UPLOAD,
            data: result || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Profiling file uploaded successfully.'
        }

        await this.logsService.create(logData);
        return result;

    }
    public async getProfilingTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any, type: string) {
        return await this.repository.profilingTable(search, limit, offset, sortBy, sortOrder, filters, type);
    }
    public async changeStatus(id: number | any, status: string, ipAddress: string, userAgent: string, userId: number) {
        const result = await this.repository.changeStatus(id, status);
        if (!result) return null;
        if (result === "alreadyVerified") return result;

        if (result.status === 'verified' && status !== 'pending') {
            const productId = await this.productService.findByName(result.product_name);
            if (!productId) {
                const logData = {
                    actioned_by: userId,
                    type: this.module,
                    action: ACTION.CREATE,
                    data: result || {},
                    ip_address: ipAddress,
                    user_agent: userAgent,
                    message: `Product : ${result.product_name} not found for lead id: ${result.id}`
                }
                await this.logsService.create(logData);
            }
            this.leadService.create({
                name: result.name,
                email: result.email,
                phone: result.phone_no,
                company: result.company,
                value: null,
                department: result.department,
                designation: result.designation,
                website: null,
                address: result.address,
                zipcode: null,
                city: result.city,
                state: result.state,
                country: result.country,
                source: result.source,
                assigned_to: null,
                assigned_by: null,
                product_id: productId || null
            }, ipAddress, userAgent, userId);
        }

        await this.logsService.create({
            actioned_by: userId,
            type: this.module,
            action: ACTION.UPDATE,
            data: result || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: `Profiling id: ${id} status changed to: ${status}`
        });

        return result;
    }

}