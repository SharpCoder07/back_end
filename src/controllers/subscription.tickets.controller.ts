import { Request, Response } from "express";
import { SubscriptionTicketService } from "../services/subscription.ticket.service";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { CreateSubscriptionTicketDto } from "../dto/subscription-ticket/subscription.ticket.create.dto";
import { UpdateSubscriptionTicketDto } from "../dto/subscription-ticket/subscription.ticket.update.dto";
import { ChangeStatusPriorityDto } from "../dto/subscription-ticket/change.status.priority.dto";
import { SubscriptionTicketAllowedFields } from "../utils/enum.data";
import { UpdateContactPersonDto } from "../dto/subscription-ticket/update.contact.person.dto";

export class SubscriptionTicketsController {
    protected subscriptionTicketService: SubscriptionTicketService
    constructor() {
        this.subscriptionTicketService = new SubscriptionTicketService();
    }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const params = req.query || {};
            params.user = req?.user;
            const tickets = await this.subscriptionTicketService.index(params as any);
            if (!tickets) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Subscription tickets not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, tickets, "Subscription tickets fetched successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = req.params.id;
            if (!id) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "Unknown subscription plan ticket");
            }
            const result = await this.subscriptionTicketService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Subscription ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Subscription ticket fetched successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CreateSubscriptionTicketDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const ticket = await this.subscriptionTicketService.create(dto);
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
            const dto = plainToClass(UpdateSubscriptionTicketDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const ticket = await this.subscriptionTicketService.update(id, dto);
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
            const ticket = await this.subscriptionTicketService.delete(id, req.body.data);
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
            const ticket = await this.subscriptionTicketService.changeStatusOrPriority(id, data, field);
            if (!ticket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Plan ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, ticket, `Plan ticket ${field} changed successfully`);
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async assign(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id) || 0;
            const assignee_to = req.body.data.assigned_to || 0;
            if (assignee_to === 0) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "The assigned_to field is required");
            }
            const result = await this.subscriptionTicketService.assign(id, req.body.data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Plan ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, `Plan ticket assigned successfully`);

        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);

        }
    }

    public getListByField = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const { search = '', field } = req.query || {};
            if (!SubscriptionTicketAllowedFields.includes(field as string)) {
                throw new Error("Invalid field name");
            }
            const result = await this.subscriptionTicketService.getListByField(search as string, field as string,  id as number);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], `Subscription ${field} not found`);
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, `${field} list retrieved successfully`);
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getByCustomerId = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const params = req.query || {};
            const result = await this.subscriptionTicketService.getByCustomerId(id, params as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Subscription ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Subscription ticket retrieved successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public updateContactPerson = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(UpdateContactPersonDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.subscriptionTicketService.updateContactPerson(id, data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Subscription ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Contact person updated successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}