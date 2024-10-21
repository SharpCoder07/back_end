import CompanyService from "../services/company.service";
import { Request, Response } from "express";
import { CreateCompanyDto } from "../dto/company/company.create.dto";
import { UpdateCompanyDto } from "../dto/company/company.update.dto";
import { HttpStatusCode } from "../utils/http.status.code";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";
const logsService = new SystemLogsService();
export class CompaniesController {
    private module = 'company'
    constructor(private companyService: CompanyService) { }

    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = req.params.id;
            const result = await this.companyService.show(Number(id));
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Company not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Company retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = plainToClass(CreateCompanyDto, (req.body.data || {}));
            const errors = await validate(data);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.companyService.create(data as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Company not created");
            }
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.CREATE,
                data: result || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Company created successfully.'
            }

            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Company created successfully",);
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = req.params.id;
            const data: UpdateCompanyDto = req.body.data || {};
            const errors = await validate(data);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.companyService.update(Number(id), data as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Company not found");
            }
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.UPDATE,
                data: result || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Company updated successfully.'
            }

            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Company updated successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async delete(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.companyService.delete(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Company not found");
            } else {
                const logData = {
                    actioned_by: req.user?.id || 1,
                    type: this.module,
                    action: ACTION.DELETE,
                    data: 'Company id: ' + req.params.id || {},
                    ip_address: req.headers['x-forwarded-for'] || req.ip,
                    user_agent: req.headers['user-agent'],
                    message: 'Company deleted successfully.'
                }

                await logsService.create(logData);
                return new SuccessResponse(res, HttpStatusCode.OK, result, "Company deleted successfully");
            }
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async uploadFile(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            if (!req.file) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "The file field is required");
            }
            const response = await this.companyService.uploadFile(req.file.path);
            if (!response) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "File not uploaded");
            }
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.UPLOAD,
                data: 'Company id: ' + req.params.id || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Company deleted successfully.'
            }

            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.CREATED, response, "File uploaded successfully");
        } catch (error: Error | any) {
            console.error('Error during file upload:', error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async companyTable(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search, limit, offset, sortBy, sortOrder, filter } = req.query || {};
            const result = await this.companyService.companyTable(search as string, limit ? parseInt(limit as any) : 10, offset ? parseInt(offset as any) : 0, sortBy as any, sortOrder as any, filter as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No companies found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Companies retrieved successfully");

        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async companyList(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const result = await this.companyService.companyList();
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No companies found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Companies retrieved successfully");

        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}