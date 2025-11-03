import { ProductTicketRepository } from "../repositories/product.ticket.repository";
import { ACTION } from "../utils/enum.data";
import { SystemLogsService } from "./system.logs.services";
import { generateTicketNumber } from "../utils/generate.ticket.number";
import { log } from "../config/logger.config";
import { BaseService } from "./base.service";
import { ProductTicket } from "../models/product.ticket";
import { CountService } from "./count.service";
import { ChartService } from "./chart.service";

export class ProductTicketService {
    protected productTicketRepository = new ProductTicketRepository();
    protected systemLogsService = new SystemLogsService();
    protected module = "product_ticket";
    protected countService: CountService;
    protected chartService: ChartService;
    constructor() {
        this.countService = new CountService(ProductTicket);
        this.chartService = new ChartService(ProductTicket);
    }

    public async getAll(params: any) {
        return await this.productTicketRepository.getAll(params);
    }
    public async show(id: number) {
        return await this.productTicketRepository.show(id);
    }

    public async create(data: any) {
        try {
            let ticket_no = generateTicketNumber();
            while (await this.findByTicketNumber(ticket_no)) {
                ticket_no = generateTicketNumber();
            }
            data.ticket_no = ticket_no;
            const result = await this.productTicketRepository.create(data);
            if (!result) {
                return false;
            }
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: result.id,
                action: ACTION.CREATE,
                data: data || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: "Product ticket created successfully",
            };
            await this.systemLogsService.create(logData);
            return result;
        } catch (error: any) {
            console.error("Error creating product ticket:", error);
            log.error("Error in ProductTicketService create method", error);
            throw new Error(`Failed to create ticket: ${error.message}`);
        }
    }

    public async update(id: number, data: any) {
        try {
            const result = await this.productTicketRepository.update(id, data);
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
                    message: "Product ticket updated successfully",
                };
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in ProductTicketService update method", error);
            throw new Error(error.message);
        }
    }
    public async destroy(id: number, data: any) {
        try {
            const result = await this.productTicketRepository.destroy(id);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: "Product ticket deleted successfully",
                };
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in ProductTicketService destroy method", error);
            throw new Error(error.message);
        }
    }

    public async fetchByCustomerId(id: number, params: any) {
        return await this.productTicketRepository.fetchByCustomerId(id, params);
    }

    public async changeStatusOrPriority(id: number, data: any, field: string) {
        try {
            const result = await this.productTicketRepository.changeStatusOrPriority(
                id,
                data,
                field
            );
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: "Product ticket id: " + id + field + +data.status || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: "Product ticket status changed to " + data.status,
                };
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error(
                "Error in ProductTicketService changeStatusOrPriority method",
                error
            );
            throw new Error(error.message);
        }
    }

    public async assign(id: number, data: any) {
        try {
            const result = await this.productTicketRepository.assign(id, data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.ASSIGN,
                    data:
                        "Product ticket id: " + id + "Assigned to: " + data.assigned_to ||
                        {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: "Product ticket assigned successfully",
                };
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in ProductTicketService assign method", error);
            throw new Error(error.message);
        }
    }

    public async findByTicketNumber(ticket_no: string) {
        return await this.productTicketRepository.findByTicketNumber(ticket_no);
    }

    public updateReferenceTicket = async (id: number, data: any) => {
        try {
            const result = await this.productTicketRepository.update(id, data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data:
                        "Product ticket id: " +
                        id +
                        "Reference ticket: " +
                        data.reference_ticket || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: "Product ticket reference ticket updated successfully",
                };
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error(
                "Error in ProductTicketService updateReferenceTicket method",
                error
            );
            throw new Error(error.message);
        }
    };

    public async getListByField(
        field: string,
        nameField: string,
        id: number = 0
    ) {
        try {
            const model = ProductTicket;
            const result = await BaseService.getListByField(
                model,
                field,
                nameField,
                id
            );
            if (!result) {
                return false;
            }
            return result;
        } catch (error: any) {
            log.error("Error in ProductTicketService getListByField method", error);
            throw new Error(error.message);
        }
    }

    public updateContactPerson = async (id: number, data: any) => {
        try {
            const result = await this.productTicketRepository.update(id, data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data:
                        "Product ticket id: " +
                        id +
                        "Contact person: " +
                        data.contact_person || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: "Product ticket contact person updated successfully",
                };
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error(
                "Error in ProductTicketService updateContactPerson method",
                error
            );
            throw new Error(error.message);
        }
    };

    public async counts(params: any) {
        try {
            const statusList = ["open", "closed", "in-progress"];
            const priorityList = ["low", "medium", "high"];
            const chartData = await this.chartService.generateChartData({
                ...params,
                statusList,
            });
            const count = await this.countService.getCounts({
                ...params,
                statusList,
                priorityList,
            });
            if (count["in-progress"] !== undefined) {
                count["inProgress"] = count["in-progress"];
                delete count["in-progress"];
            }

            if (chartData["in-progress"] !== undefined) {
                chartData["inProgress"] = chartData["in-progress"];
                delete chartData["in-progress"];
            }

            return {
                ...count,
                weekChart: chartData,
                monthChart: chartData,
            };
            return { ...count, weekChart: chartData, monthChart: chartData };
        } catch (error: Error | any) {
            log.error("Error in ProductTicketService counts method", error);
            throw new Error(error.message);
        }
    }
}
