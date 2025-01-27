import { SubscriptionTicketRepository } from "../repositories/subscription.ticket.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { generateTicketNumber } from "../utils/generate.ticket.number";

const logsService = new SystemLogsService();

export class SubscriptionTicketService {
    private module = 'subscription_tickets';
    private subscriptionTicketRepository: SubscriptionTicketRepository;

    constructor() {
        this.subscriptionTicketRepository = new SubscriptionTicketRepository();
    }

    public async index(limit: number) {
        try {
            return this.subscriptionTicketRepository.findAll(limit);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async show(id: number) {
        try {
            return this.subscriptionTicketRepository.show(id);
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
            const result = await this.subscriptionTicketRepository.create(data);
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
                    message: 'Ticket created successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any) {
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
                    message: 'Ticket updated successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async delete(id: number, data: any) {
        try {
            const result = this.subscriptionTicketRepository.delete(id);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Ticket deleted successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async changeStatusOrPriority(id: number, data: any, field: string) {
        try {
            const result = await this.subscriptionTicketRepository.changeStatusOrPriority(id, data, field);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: "Ticket id: " + id + field + + data.status || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Ticket status changed to ' + data.status
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async assign(id: number, data: any) {
        try {
            const result = this.subscriptionTicketRepository.assign(id, data);
            if (!result) {
                return false
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Ticket assigned successfully'
                }
                await logsService.create(logData);
            }
            return result
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    public async findByTicketNumber(ticket_no: string) {
        return await this.subscriptionTicketRepository.findByTicketNumber(ticket_no);
    }
}
