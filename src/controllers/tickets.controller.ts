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

export class TicketsController {
    protected ticketService: TicketService
    constructor() {
        this.ticketService = new TicketService();
    }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const tickets = await this.ticketService.index();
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

    public async changeStatus(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const ticket = await this.ticketService.changeStatus(id, req.body.data);
            if (!ticket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, ticket, "Ticket status changed successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}