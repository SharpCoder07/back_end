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
import { ChangeStatusPriorityDto } from "../dto/subscription-ticket/change.status.priority.dto";
import { LIMIT, OFFSET, ProductTicketAllowedFields } from "../utils/enum.data";
import { UpdateReferenceTicketDto } from "../dto/product-ticket/update.reference.ticket.dto";
import { UpdateContactPersonDto } from "../dto/product-ticket/update.contact.person.dto";


export class ProductTicketsController {
    protected productTicketService = new ProductTicketService()

    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search, limit, offset, sortBy, sortOrder, filters } = req.query || {};
            const productTickets = await this.productTicketService.getAll(search as string, limit ? parseInt(limit as any) : LIMIT, offset ? parseInt(offset as any) : OFFSET, sortBy as string, sortOrder as any, filters as any);
            if (!productTickets) {
                return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "No productTickets");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, productTickets, "Product tickets retrieved successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.productTicketService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Product ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Product ticket retrieved successfully");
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
            const result = await this.productTicketService.create(createDto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], "Product ticket not created");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Product ticket created successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const isReference = !!data.reference_ticket;

            // Choose the correct DTO and service method
            const dtoClass = isReference ? UpdateReferenceTicketDto : UpdateProductTicketDto;
            const serviceMethod = isReference ? this.productTicketService.updateReferenceTicket : this.productTicketService.update;

            // Prepare and validate DTO
            const updateDto = plainToClass(dtoClass, { ...data, id });
            const errors = await validate(updateDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            // Call the appropriate service method
            const result = await serviceMethod.call(this.productTicketService, id, updateDto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], "Product ticket not updated");
            }
            const message = isReference ? "Product ticket reference updated successfully" : "Product ticket updated successfully";
            // Return success response
            return new SuccessResponse(res, HttpStatusCode.OK, result, message);
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }


    public async destroy(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.productTicketService.destroy(id, req.body.data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Product ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Product ticket deleted successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async fetchByCustomerId(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const params = req.query || {};
            const result = await this.productTicketService.fetchByCustomerId(id, params as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Product ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Product ticket retrieved successfully");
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
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Product ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, ticket, `Product ticket ${field} changed successfully`);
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
            const result = await this.productTicketService.assign(id, req.body.data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Product ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, `Product ticket assigned successfully`);
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getListByField = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const { search = '', field } = req.query || {};
            if (!ProductTicketAllowedFields.includes(field as string)) {
                throw new Error("Invalid field name");
            }
            const result = await this.productTicketService.getListByField(search as string, field as string, id as number);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], `Product ${field} not found`);
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, `Product ${field} list retrieved successfully`);
        } catch (error: any) {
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
            const result = await this.productTicketService.updateContactPerson(id, data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Product ticket not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Contact person updated successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

}