import { Request, Response } from "express";
import { TicketService } from "../services/ticket.service";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { CreateTicketDto } from "../dto/ticket/ticket.create.dto";
import { UpdateTicketDto } from "../dto/ticket/ticket.update.dto";
import { ChangeStatusPriorityDto } from "../dto/ticket/change.status.priority.dto";

export class TicketsController {
    protected ticketService: TicketService
    constructor() {
        this.ticketService = new TicketService();
    }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const limit:number = Number(req.query.limit) || 50;
            const tickets = await this.ticketService.index(limit);
            if (!tickets) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Tickets not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, tickets, "Tickets fetched successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const ticket = await this.ticketService.show(id);
            if (!ticket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, ticket, "Ticket fetched successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CreateTicketDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const ticket = await this.ticketService.create(dto);
            if (!ticket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Ticket not created");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, ticket, "Ticket created successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(UpdateTicketDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const ticket = await this.ticketService.update(id, dto);
            if (!ticket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Ticket not updated");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, ticket, "Ticket updated successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async delete(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const ticket = await this.ticketService.delete(id, req.body.data);
            if (!ticket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Ticket not deleted");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, ticket, "Ticket deleted successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async changeStatusOrPriority(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const field = req.params.field;
            if (field !== "status" && field !== "priority") {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "Invalid field");
            }
            const dto = plainToClass(ChangeStatusPriorityDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const ticket = await this.ticketService.changeStatusOrPriority(id, data, field);
            if (!ticket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, ticket, `Ticket ${field} changed successfully`);
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async changeAssignee(req:Request, res:Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id) || 0;
            const assignee_to = req.body.data.assigned_to || 0;
            if (assignee_to === 0) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "The assignee field is required");
            }
            const ticket = await this.ticketService.assign(id, req.body.data);
            if (!ticket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, ticket, `Ticket assigned successfully`);

        } catch (error:any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);

        }
    }
}