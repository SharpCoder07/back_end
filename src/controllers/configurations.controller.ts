import { ConfigurationService } from "../services/configurations.service";
import { Request, Response } from "express";
import { HttpStatusCode } from "../utils/http.status.code";
import { CreateConfigurationsDto as CreateDto } from "../dto/configuration/configurations.create.dto";
import { UpdateConfigurationsDto as UpdateDto } from "../dto/configuration/configurations.update.dto";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { LIMIT, OFFSET } from "../utils/enum.data";

export class ConfigurationsController {
    constructor(private configurationService: ConfigurationService) {
    }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            let data = {
                id: Number(req.params.id) || 0,
                type: req.params.type,
                name: req.params.name,
            }
            const result = await this.configurationService.index(data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Configuration not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Configuration retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const result = await this.configurationService.show(Number(req.params.id));
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Configuration not found");
            }
            // let parsedValue = JSON.parse(result.value);
            // result.value = parsedValue;
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Configuration retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async create(req: Request, res: Response) {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CreateDto, data);
            const errors = await validate(dto);

            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.configurationService.create(dto);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Unable to create configuration", data: {} });
            }
            return res.status(HttpStatusCode.CREATED).json({ status: true, data: result, message: "Configuration created successfully", });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message, data: {} });
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const id = Number(req.params.id);
            const dto = plainToClass(UpdateDto, { ...data, id });
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.configurationService.update(id, dto);
            if (!result) {
               return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Configuration not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Configuration updated successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async delete(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const result = await this.configurationService.delete(Number(req.params.id));
            if (!result) {
              return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Configuration not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Configuration deleted successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async findAll(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search, limit, offset, sortBy, sortOrder, settingType } = req.query || {};
            const filters = req.query.filters || {};
            const result = await this.configurationService.findAll(search as string, limit ? parseInt(limit as string) : LIMIT, offset ? parseInt(offset as string) : OFFSET, sortBy as string, sortOrder as string, filters, settingType as string);

            if (!result) {
               return new   ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No configuration found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Configuration retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}