import { Request, Response } from "express";
import { VisitExpenseService } from "../services/visit.expense.service";
import { CreateVisitExpenseDto } from "../dto/visit-expense/create.visit.expense.dto";
import { UpdateVisitExpenseDto } from "../dto/visit-expense/update.visit.expense.dto";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { log } from "../config/logger.config";
import { ApprovalDto } from "../dto/visit-expense/approval.dto";

export class VisitExpensesController {
    private visitExpenseService: VisitExpenseService;
    constructor() {
        this.visitExpenseService = new VisitExpenseService();
    }
    public findAll = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const params = req.query || {};
            const visitExpenses = await this.visitExpenseService.findAll(params as any);
            return new SuccessResponse(res, HttpStatusCode.OK, visitExpenses, "Visit Expenses retrieved successfully");
        } catch (error: any) {
            log.error("Error in getting visit expenses", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public show = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const visitExpense = await this.visitExpenseService.show(id);
            if (!visitExpense) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Visit Expense not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, visitExpense, "Visit Expense retrieved successfully");
        } catch (error: any) {
            log.error("Error in getting visit expense", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public create = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CreateVisitExpenseDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.BAD_REQUEST, errors);
            }
            const visitExpense = await this.visitExpenseService.create(dto);
            return new SuccessResponse(res, HttpStatusCode.CREATED, visitExpense, "Visit Expense created successfully");
        } catch (error: any) {
            log.error("Error in creating visit expense", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public update = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(UpdateVisitExpenseDto, { ...data, id: id });
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const visitExpense = await this.visitExpenseService.update(id, dto);
            if (!visitExpense) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Visit Expense not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, visitExpense, "Visit Expense updated successfully");
        } catch (error: any) {
            log.error("Error in updating visit expense", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public destroy = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const visitExpense = await this.visitExpenseService.destroy(id, req.body.data || {});
            if (!visitExpense) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Visit Expense not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, [], "Visit Expense deleted successfully");
        } catch (error: any) {
            log.error("Error in deleting visit expense", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public approval = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(ApprovalDto, { ...data, id: id });
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const visitExpense = await this.visitExpenseService.approval(id, dto);
            if (!visitExpense) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Visit Expense not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, visitExpense, "Visit Expense updated successfully");
        } catch (error: any) {
            log.error("Error in updating visit expense", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}