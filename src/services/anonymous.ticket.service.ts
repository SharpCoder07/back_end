import { AnonymousTicketRepository } from "../repositories/anonymous.ticket.repository";
import { log } from "../config/logger.config";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { BaseService } from "./base.service";
import { generateTicketNumber } from "../utils/generate.ticket.number";
import { AnonymousTicket } from "../models/anonymous.ticket";
import { CountService } from "./count.service";
import { ChartService } from "./chart.service";

export class AnonymousTicketService {
    private anonymousTicketRepository: AnonymousTicketRepository;
    private systemLogsService: SystemLogsService;
    public module = "anonymous_ticket";
    public countService: CountService;
    public chartService: ChartService;
    constructor() {
        this.anonymousTicketRepository = new AnonymousTicketRepository();
        this.systemLogsService = new SystemLogsService();
        this.countService = new CountService(AnonymousTicket);
        this.chartService = new ChartService(AnonymousTicket);
    }

    public async getAll(params: any) {
        try {
            return await this.anonymousTicketRepository.getAll(params);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async create(data: any) {
        try {
            let ticket_no = generateTicketNumber();
            while (await this.findByTicketNumber(ticket_no)) {
                ticket_no = generateTicketNumber();
            }
            data.ticket_no = ticket_no;
            const result = await this.anonymousTicketRepository.create(data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: result.id,
                action: ACTION.CREATE,
                data: result,
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: "Anonymous ticket created successfully",
            };
            await this.systemLogsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketService create method", error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any) {
        try {
            const result = await this.anonymousTicketRepository.update(id, data);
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
                    message: "Anonymous ticket updated successfully",
                };
                await this.systemLogsService.create(logData);
                return result;
            }
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketService update method", error);
            throw new Error(error.message);
        }
    }
    public async show(id: number) {
        try {
            return await this.anonymousTicketRepository.show(id);
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketService show method", error);
            throw new Error(error.message);
        }
    }
    public async findByTicketNumber(ticket_no: string) {
        try {
            return await this.anonymousTicketRepository.findByTicketNumber(ticket_no);
        } catch (error: Error | any) {
            log.error(
                "Error in AnonymousTicketService findByTicketNumber method",
                error
            );
            throw new Error(error.message);
        }
    }
    public async assign(id: number, data: any) {
        try {
            const result = await this.anonymousTicketRepository.assign(id, data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.ASSIGN,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: "Anonymous ticket assigned successfully",
                };
                await this.systemLogsService.create(logData);
                return result;
            }
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketService assign method", error);
            throw new Error(error.message);
        }
    }
    public async changeStatusOrPriority(id: number, data: any, field: string) {
        try {
            const result =
                await this.anonymousTicketRepository.changeStatusOrPriority(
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
                    action: ACTION.ASSIGN,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: "Anonymous ticket status or priority changed successfully",
                };
                await this.systemLogsService.create(logData);
                return result;
            }
        } catch (error: Error | any) {
            log.error(
                "Error in AnonymousTicketService changeStatusOrPriority method",
                error
            );
            throw new Error(error.message);
        }
    }

    public async getListByField(search: string, field: string, id: number = 0) {
        try {
            const model = AnonymousTicket;
            return await BaseService.getListByField(model, search, field, id);
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketService getListByField method", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number, data: any) {
        try {
            const result = await this.anonymousTicketRepository.delete(id);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: {},
                    ip_address: data.ipAddress || "",
                    user_agent: data.userAgent || "",
                    message: "Anonymous ticket deleted successfully",
                };
                await this.systemLogsService.create(logData);
                return result;
            }
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketService delete method", error);
            throw new Error(error.message);
        }
    }

    public getByCustomerId = async (customerId: number, params: any) => {
        try {
            return await this.anonymousTicketRepository.getByCustomerId(
                customerId,
                params
            );
        } catch (error: Error | any) {
            log.error(
                "Error in AnonymousTicketService getByCustomerId method",
                error
            );
            throw new Error(error.message);
        }
    };

    public updateContactPerson = async (id: number, data: any) => {
        try {
            const result = await this.anonymousTicketRepository.update(id, data);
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
                    message: "Anonymous ticket contact person updated successfully",
                };
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error(
                "Error in AnonymousTicketService updateContactPerson method",
                error
            );
            throw new Error(error.message);
        }
    };

    public async counts(params: any) {
        try {
            const statusList = ["open", "closed", "in-progress"];
            const priorityList = ["low", "medium", "high"];
            const weeklyChart = await this.chartService.generateChartData({ ...params , statusList });
            const monthlyChart = await this.chartService.generateChartData({ ...params , statusList, type: "month" });
            const count = await this.countService.getCounts({
                ...params,
                statusList,
                priorityList,
            });
            if ("in-progress" in count) {
                count["inProgress"] = count["in-progress"];
                delete count["in-progress"];
            }
           return { ...count, weekChart: weeklyChart, monthChart: monthlyChart };
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketService counts method", error);
            throw new Error(error.message);
        }
    }
}
