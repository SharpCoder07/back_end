import { ConfigurationService } from "../services/configurations.service";
import { Request, Response } from "express";
import { HttpStatusCode } from "../shared/httpStatusCode";
import { CreateConfigurationsDto as CreateDto } from "../dtos/configurations/configurations.create.dto";
import { UpdateConfigurationsDto as UpdateDto } from "../dtos/configurations/configurations.update.dto";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { formatValidationErrors } from "../shared/errorFormatter";

export class ConfigurationController {
    constructor(private configurationService: ConfigurationService) {
    }
    public async index(req: Request, res: Response) {
        try {
            const result = await this.configurationService.index();
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, data: { message: "Configuration not found" } });
            }
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: error.message } });
        }
    }

    public async show(req: Request, res: Response) {
        try {
            const result = await this.configurationService.show(Number(req.params.id));
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, data: { message: "Configuration not found" } });
            }
            let parsedValue = JSON.parse(result.value);
            result.value = parsedValue;
            return res.status(HttpStatusCode.OK).json({ status: true, data: { message: "Configuration retrieved successfully", configuration: result } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: error.message } });
        }
    }

    public async create(req: Request, res: Response) {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CreateDto, data);
            const errors = await validate(dto);

            if (errors.length > 0) {
                const formattedErrors = formatValidationErrors(errors);
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({
                    status: false,
                    data: { errors: formattedErrors }
                });
            }
            const result = await this.configurationService.create(dto);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, data: { message: "Unable to create configuration" } });
            }
            return res.status(HttpStatusCode.CREATED).json({ status: true, data: { message: "Configuration created successfully" } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: error.message } });
        }
    }

    public async update(req: Request, res: Response) {
        try {
            const data = req.body.data || {};
            const id = Number(req.params.id);
            const dto = plainToClass(UpdateDto, { ...data, id});
            const errors = await validate(dto);
            if (errors.length > 0) {
                const formattedErrors = formatValidationErrors(errors);
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, data: {errors: formattedErrors } });
            }
            const result = await this.configurationService.update(id, dto);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, data: { message: "Configuration not found" } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, data: { message: "Configuration updated successfully" } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: error.message } });
        }
    }

    public async delete(req: Request, res: Response) {
        try {
            const result = await this.configurationService.delete(Number(req.params.id));
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, data: { message: "Configuration not found" } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, data: { message: "Configuration deleted successfully" } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: error.message } });
        }
    }
    public async getConfigurationTable(req: Request, res: Response) {
        try {
            const { search, limit, offset, sortBy, sortOrder } = req.body || {};
            const filters = req.query.filters || {};
            const result = await this.configurationService.configurationTable(search, limit ? parseInt(limit) : 10, offset ? parseInt(offset) : 0, sortBy, sortOrder, filters);

            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, data: { message: "Configuration not found" } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, data: { message: "Configuration retrieved successfully", response: result } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: error.message } });
        }
    }
    public async getConfigurationByModules(req: Request, res: Response) {
        try {
            const result = await this.configurationService.getConfigurationByModules();
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, data: { message: "Modules not found" } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, data: { message: "Modules retrieved successfully", response: result } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: error.message } });
        }
    }
}