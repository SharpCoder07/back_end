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
            let data = {
                id: Number(req.params.id) || 0,
                type: req.params.type,
                name: req.params.name,
            }
            const result = await this.configurationService.index(data);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, data: { message: "Configuration not found" } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, message: "Configuration retrieved successfully", data: { configuration: result } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: error.message } });
        }
    }

    public async show(req: Request, res: Response) {
        try {
            const result = await this.configurationService.show(Number(req.params.id));
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false,  message: "Configuration not found"  , data: {} });
            }
            let parsedValue = JSON.parse(result.value);
            result.value = parsedValue;
            return res.status(HttpStatusCode.OK).json({ status: true, message: "Configuration retrieved successfully", data: { configuration: result } });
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
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Unable to create configuration", data: {  } });
            }
            return res.status(HttpStatusCode.CREATED).json({ status: true, message: "Configuration created successfully", data: {  } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false,  message: error.message, data: { } });
        }
    }

    public async update(req: Request, res: Response) {
        try {
            const data = req.body.data || {};
            const id = Number(req.params.id);
            const dto = plainToClass(UpdateDto, { ...data, id });
            const errors = await validate(dto);
            if (errors.length > 0) {
                const formattedErrors = formatValidationErrors(errors);
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, data: { errors: formattedErrors } });
            }
            const result = await this.configurationService.update(id, dto);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Configuration not found",  data: {  } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, message: "Configuration updated successfully", data: {  } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message, data: {  } });
        }
    }

    public async delete(req: Request, res: Response) {
        try {
            const result = await this.configurationService.delete(Number(req.params.id));
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Configuration not found", data: {  }});
            }
            return res.status(HttpStatusCode.OK).json({ status: true,  message: "Configuration deleted successfully" , data: {} });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message, data: {  } });
        }
    }
    public async getConfigurationTable(req: Request, res: Response) {
        try {
            const { search, limit, offset, sortBy, sortOrder } = req.body || {};
            const filters = req.query.filters || {};
            const result = await this.configurationService.configurationTable(search, limit ? parseInt(limit) : 10, offset ? parseInt(offset) : 0, sortBy, sortOrder, filters);

            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Configuration not found" , data: { } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, message: "Configuration retrieved successfully", data: {  response: result } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message, data: {  } });
        }
    }
}