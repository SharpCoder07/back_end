import { AnonymousTicketService } from "../services/anonymous.ticket.service";
import { UpdateAnonymousTicketDto } from "../dto/anonymous-ticket/update.anonymous.ticket.dto";
import { Request, Response } from "express";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { plainToClass } from "class-transformer";
import { validate } from 'class-validator';
import { CreateAnonymousTicketDto } from "../dto/anonymous-ticket/create.anonymous.ticket.dto";
import { ChangeStatusPriorityDto } from "../dto/subscription-ticket/change.status.priority.dto";
import { AssignAnonymousTicketDto } from "../dto/anonymous-ticket/assign.dto";
import { AnonymousTicketAllowedFields } from "../utils/enum.data";
import { UpdateContactPersonDto } from "../dto/anonymous-ticket/update.contact.person.dto";

export class AnonymousTicketController {
    private anonymousTicketService: AnonymousTicketService;

    constructor() {
        this.anonymousTicketService = new AnonymousTicketService();
    }

    public index = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const params = req.query || {};
            params.user = req?.user;
            const anonymousTickets = await this.anonymousTicketService.getAll(params as any);
            return new SuccessResponse(res, HttpStatusCode.OK, anonymousTickets, "Anonymous tickets retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public create = async (req: Request, res: Response): Promise<SuccessResponse | ValidationErrorResponse | ErrorResponse | any> => {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CreateAnonymousTicketDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const anonymousTicket = await this.anonymousTicketService.create(dto);
            if (!anonymousTicket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Anonymous ticket not created");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, anonymousTicket, "Anonymous ticket created successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public update = async (req: Request, res: Response): Promise<SuccessResponse | ValidationErrorResponse | ErrorResponse | any> => {
        try {
            const anonymousTicketId = parseInt(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(UpdateAnonymousTicketDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const anonymousTicket = await this.anonymousTicketService.update(anonymousTicketId, dto);
            if (!anonymousTicket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Anonymous ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, anonymousTicket, "Anonymous ticket updated successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public show = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const anonymousTicketId = parseInt(req.params.id);
            const anonymousTicket = await this.anonymousTicketService.show(anonymousTicketId);
            if (!anonymousTicket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Anonymous ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, anonymousTicket, "Anonymous ticket retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public assign = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const anonymousTicketId = parseInt(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(AssignAnonymousTicketDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const anonymousTicket = await this.anonymousTicketService.assign(anonymousTicketId, data);
            if (!anonymousTicket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Anonymous ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, anonymousTicket, "Anonymous ticket assigned successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public changeStatusOrPriority = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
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
            const anonymousTicket = await this.anonymousTicketService.changeStatusOrPriority(id, data, field);
            if (!anonymousTicket) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Anonymous ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, anonymousTicket, "Anonymous ticket status or priority changed successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getListByField = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const id = Number(req.params.id);
            const { field, search = '' } = req.query || {};
            if (!AnonymousTicketAllowedFields.includes(field as string)) {
                throw new Error("Invalid field name");
            }
            const anonymousTickets = await this.anonymousTicketService.getListByField(search as string, field as string, id);
            if (!anonymousTickets) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Anonymous tickets not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, anonymousTickets, "Anonymous tickets retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public delete = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const anonymousTicketId = parseInt(req.params.id);
            const result = await this.anonymousTicketService.delete(anonymousTicketId, req.body.data || {});
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Anonymous ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, [], "Anonymous ticket deleted successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getByCustomerId = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const customerId = parseInt(req.params.id);
             const params = req.query || {};
            const anonymousTickets = await this.anonymousTicketService.getByCustomerId(customerId, params as any);
            if (!anonymousTickets) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Anonymous tickets not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, anonymousTickets, "Anonymous tickets retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public updateContactPerson = async(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(UpdateContactPersonDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.anonymousTicketService.updateContactPerson(id, data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Anonymous ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Contact person updated successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

}