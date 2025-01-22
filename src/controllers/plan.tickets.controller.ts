import { Request, Response } from "express";
import { PlanTicketService } from "../services/plan.ticket.service";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { CreatePlanTicketDto } from "../dto/plan-ticket/plan.ticket.create.dto";
import { UpdatePlanTicketDto } from "../dto/plan-ticket/plan.ticket.update.dto";
import { ChangeStatusPriorityDto } from "../dto/plan-ticket/change.status.priority.dto";

export class PlanTicketsController {
    protected planTicketService: PlanTicketService
    constructor() {
        this.planTicketService = new PlanTicketService();
    }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const limit:number = Number(req.query.limit) || 50;
            const tickets = await this.planTicketService.index(limit);
            if (!tickets) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Plan tickets not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, tickets, "Plan tickets fetched successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.planTicketService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Plan ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Plan ticket fetched successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CreatePlanTicketDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const ticket = await this.planTicketService.create(dto);
            if (!ticket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Plan ticket not created");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, ticket, "Plan ticket created successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(UpdatePlanTicketDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const ticket = await this.planTicketService.update(id, dto);
            if (!ticket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Plan ticket not updated");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, ticket, "Plan ticket updated successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async delete(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const ticket = await this.planTicketService.delete(id, req.body.data);
            if (!ticket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Plan ticket not deleted");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, ticket, "Plan ticket deleted successfully");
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
            const ticket = await this.planTicketService.changeStatusOrPriority(id, data, field);
            if (!ticket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Plan ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, ticket, `Plan ticket ${field} changed successfully`);
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async assign(req:Request, res:Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id) || 0;
            const assignee_to = req.body.data.assigned_to || 0;
            if (assignee_to === 0) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "The assigned_to field is required");
            }
            const result = await this.planTicketService.assign(id, req.body.data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Plan ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, `Plan ticket assigned successfully`);

        } catch (error:any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);

        }
    }
}