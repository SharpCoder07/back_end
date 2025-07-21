import { VisitExpenseRepository } from "../repositories/visit.expense.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";

export class VisitExpenseService {
    private module = "visit_expense"
    private visitExpenseRepository: VisitExpenseRepository
    private logsService: SystemLogsService
    constructor() {
        this.visitExpenseRepository = new VisitExpenseRepository();
        this.logsService = new SystemLogsService();
    }

    public async findAll(params: any) {
        try {
            return await this.visitExpenseRepository.findAll(params);
        } catch (error: Error | any) {
            log.error("Error in VisitExpenseService findAll method", error);
            throw new Error(error.message);
        }
    }

    public async show(id: number) {
        try {
            return await this.visitExpenseRepository.show(id);
        } catch (error: Error | any) {
            log.error("Error in VisitExpenseService show method", error);
            throw new Error(error.message);
        }
    }

    public async create(data: any) {
        try {
            const result = await this.visitExpenseRepository.create(data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: result.id,
                    action: ACTION.CREATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Visit Expense created successfully'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in VisitExpenseService create method", error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any) {
        try {
            const result = await this.visitExpenseRepository.update(id, data);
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
                    message: 'Visit Expense updated successfully'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in VisitExpenseService update method", error);
            throw new Error(error.message);
        }
    }

    public async destroy (id: number, data:any) {
        try {
            const result = await this.visitExpenseRepository.destroy(id);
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
                    message: 'Visit Expense deleted successfully'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in VisitExpenseService destroy method", error);
            throw new Error(error.message);
        }
    }

    public async approval (id: number, data: any) {
        try {
            const result = await this.visitExpenseRepository.approval(id, data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: data.is_approved ? ACTION.APPROVE : ACTION.REJECT,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Visit Expense approved successfully'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in VisitExpenseService approval method", error);
            throw new Error(error.message);
        }
    }
}