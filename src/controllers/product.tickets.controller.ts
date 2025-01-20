import { Request, Response } from "express";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ProductTicketService } from "../services/product.ticket.service";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { CreateProductTicketDto } from "../dto/product-ticket/create.product.ticket.dto";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { UpdateProductTicketDto } from "../dto/product-ticket/update.product.ticket.dto";
import { ChangeStatusPriorityDto } from "../dto/plan-ticket/change.status.priority.dto";
import { LIMIT, OFFSET } from "../utils/enum.data";


export class ProductTicketsController {
    protected productTicketService = new ProductTicketService()

    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search, limit, offset, sortBy, sortOrder } = req.query || {};
            const supports = await this.productTicketService.getAll(search as string, limit ? parseInt(limit as any) : LIMIT, offset ? parseInt(offset as any) : OFFSET, sortBy as string, sortOrder as any);
            if (!supports) {
                return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "No supports");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, supports, "Supports retrieved successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const support = await this.productTicketService.show(id);
            if (!support) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Support not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, support, "Support retrieved successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    
    public async store(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const createDto = plainToClass(CreateProductTicketDto, data);
            const errors = await validate(createDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const support = await this.productTicketService.create(createDto);
            if (!support) {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], "Support not created");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, support, "Support created successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const updateDto = plainToClass(UpdateProductTicketDto, { ...data, id: id });
            const errors = await validate(updateDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const support = await this.productTicketService.update(id, updateDto);
            if (!support) {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], "Support not updated");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, support, "Support updated successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async destroy(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const support = await this.productTicketService.destroy(id, req.body.data);
            if (!support) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Support not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, support, "Support deleted successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async fetchByCustomerId(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const support = await this.productTicketService.fetchByCustomerId(id);
            if (!support) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Support not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, support, "Support retrieved successfully");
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
                const ticket = await this.productTicketService.changeStatusOrPriority(id, data, field);
                if (!ticket) {
                    return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Ticket not found");
                }
                return new SuccessResponse(res, HttpStatusCode.OK, ticket, `Ticket ${field} changed successfully`);
            } catch (error: any) {
                return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
            }
        }

    public async changeAssignee(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id) || 0;
            const assignee_to = req.body.data.assigned_to || 0;
            if (assignee_to === 0) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "The assigned_to field is required");
            }
            const support = await this.productTicketService.assign(id, req.body.data);
            if (!support) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Support not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, support, `Support assigned successfully`);
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

}