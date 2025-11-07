import { SubscriptionTicketRepository } from "../repositories/subscription.ticket.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { generateTicketNumber } from "../utils/generate.ticket.number";
import { log } from "../config/logger.config";
import { SubscriptionTicket } from "../models/subscription.ticket";
import { BaseService } from "./base.service";
import { CountService } from "./count.service";
import { ChartService } from "./chart.service";

const logsService = new SystemLogsService();

export class SubscriptionTicketService {
    private module = 'subscription_ticket';
    private subscriptionTicketRepository: SubscriptionTicketRepository;
    private countService: CountService;
    private chartService: ChartService;

    constructor() {
        this.subscriptionTicketRepository = new SubscriptionTicketRepository();
        this.countService = new CountService(SubscriptionTicket);
        this.chartService = new ChartService(SubscriptionTicket);
    }

    public async index(params: any) {
        try {
            return this.subscriptionTicketRepository.findAll(params as any);
        } catch (error: Error | any) {
            log.error("Error in SubscriptionTicketService index method", error);
            throw new Error(error.message);
        }
    }
    public async show(id: number | string) {
        try {
            return this.subscriptionTicketRepository.show(id);
        } catch (error: Error | any) {
            log.error("Error in SubscriptionTicketService show method", error);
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
            const result = await this.subscriptionTicketRepository.create(data);
            if (!result) {
                throw new Error("Subscription ticket not created");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: result.id,
                    action: ACTION.CREATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Subscription ticket created successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in SubscriptionTicketService create method", error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any) {
        try {
            const result = await this.subscriptionTicketRepository.update(id, data);
            if (!result) {
                throw new Error("Subscription ticket not found");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Subscription ticket updated successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in SubscriptionTicketService update method", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number, data: any) {
        try {
            const result = this.subscriptionTicketRepository.delete(id);
            if (!result) {
                throw new Error("Subscription ticket not found");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Subscription ticket deleted successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in SubscriptionTicketService delete method", error);
            throw new Error(error.message);
        }
    }

    public async changeStatusOrPriority(id: number, data: any, field: string) {
        try {
            const result = await this.subscriptionTicketRepository.changeStatusOrPriority(id, data, field);
            if (!result) {
                throw new Error("Subscription ticket not found");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: "Subscription ticket id: " + id + field + + data.status || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Subscription ticket status changed to ' + data.status
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in SubscriptionTicketService changeStatusOrPriority method", error);
            throw new Error(error.message);
        }
    }

    public async assign(id: number, data: any) {
        try {
            const result = this.subscriptionTicketRepository.assign(id, data);
            if (!result) {
                throw new Error("Subscription ticket not found");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.ASSIGN,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Subscription ticket assigned successfully'
                }
                await logsService.create(logData);
            }
            return result
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService assign method", error);
            throw new Error(error.message)
        }
    }

    public async findByTicketNumber(ticket_no: string) {
        return await this.subscriptionTicketRepository.findByTicketNumber(ticket_no);
    }
    public async getListByField(field: string, nameField: string,  id: number = 0) {
        try {
            const model = SubscriptionTicket;
            const result = await BaseService.getListByField(model, field, nameField, id);
            if (!result) {
                return false;
            }
            return result;
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService getListByField method", error);
            throw new Error(error.message);
        }
    }

    public getByCustomerId = async (customerId: number, params: any) => {
        try {
            return await this.subscriptionTicketRepository.getByCustomerId(customerId, params);
        } catch (error: Error | any) {
            log.error("Error in SubscriptionTicketService getByCustomerId method", error);
            throw new Error(error.message);
        }
    }

    public updateContactPerson = async (id: number, data: any) => {
        try {
            const result = await this.subscriptionTicketRepository.update(id, data);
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
                    message: 'Subscription ticket contact person updated successfully'
                };
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in SubscriptionTicketService updateContactPerson method", error);
            throw new Error(error.message);
        }
    }

    public async counts (params: any) {
        try {
            const statusList = ['open', 'closed', 'in-progress'];
            const priorityList = ['low', 'medium', 'high'];

            const count =  await this.countService.getCounts({...params, statusList, priorityList});
            count['inProgress'] = count['in-progress'];
            delete count['in-progress'];

            const chartData = await this.chartService.generateChartData({ ...params , statusList });
            const monthlyChartData = await this.chartService.generateChartData({ ...params , statusList, type: "month" });
            if ("in-progress" in chartData) {
                chartData["inProgress"] = chartData["in-progress"];
                delete chartData["in-progress"];
            }

            if ("in-progress" in monthlyChartData) {
                monthlyChartData["inProgress"] = monthlyChartData["in-progress"];
                delete monthlyChartData["in-progress"];
            }

            return { ...count, weekChart: chartData, monthChart: monthlyChartData };
        } catch (error: Error | any) {
            log.error("Error in SubscriptionTicketService counts method", error);
            throw new Error(error.message);
        }
    }
}
