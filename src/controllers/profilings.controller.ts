import { Request, Response } from "express";
import { ProfilingService } from "../services/profiling.service";
import { CreateProfilingDto, UpdateProfilingDto } from "../dto/profiling.dto";
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";

const logsService = new SystemLogsService();

export class ProfilingsController {
   private module = 'profiling'
   constructor(protected profilingService: ProfilingService) { }
   async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
      try {
         const { search = '', limit = '10', offset = '0', sortBy = 'id', sortOrder = 'ASC', filters } = req.query || {};
         const result = await this.profilingService.getProfilingTable(search as string, limit ? parseInt(limit as string,) : 10, offset ? parseInt(offset as string) : 0, sortBy as string, sortOrder as string, filters as any);
         if (!result) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profiling not found");
         }
         return new SuccessResponse(res, HttpStatusCode.OK, result, "Profiling retrieved successfully");
      } catch (error: Error | any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }
   }

   async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
      try {
         const result = await this.profilingService.show(Number(req.params.id));
         if (!result) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profiling not found");
         }
         return new SuccessResponse(res, HttpStatusCode.OK, result, "Profiling retrieved successfully");
      } catch (error: Error | any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }

   }
   async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
      try {
         const data = req.body.data || {};
         const dto = plainToClass(CreateProfilingDto, data);
         const errors = await validate(dto);

         if (errors.length > 0) {
            return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
         }
         const result = await this.profilingService.create(dto);
         if (!result) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profiling not created");
         }
         const logData = {
            actioned_by: req.user?.id || 1,
            type: this.module,
            action: ACTION.CREATE,
            data: req.body.data || {},
            ip_address: req.headers['x-forwarded-for'] || req.ip,
            user_agent: req.headers['user-agent'],
            message: 'Profiling created successfully.'
         }

         await logsService.create(logData);
         return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Profiling created successfully");
      } catch (error: Error | any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }

   }

   async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
      try {
         const id = Number(req.params.id);
         const data = req.body.data || {};
         const dto = plainToClass(UpdateProfilingDto, { ...data, id: id });
         const errors = await validate(dto);

         if (errors.length > 0) {
            return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
         }
         const result = await this.profilingService.update(Number(req.params.id), dto);
         if (!result) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profiling not found");
         }
         const logData = {
            actioned_by: req.user?.id || 1,
            type: this.module,
            action: ACTION.UPDATE,
            data: req.body.data || {},
            ip_address: req.headers['x-forwarded-for'] || req.ip,
            user_agent: req.headers['user-agent'],
            message: 'Profiling updated successfully.'
         }

         await logsService.create(logData);
         return new SuccessResponse(res, HttpStatusCode.OK, result, "Profiling updated successfully");
      } catch (error: Error | any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }
   }

   async delete(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
      try {
         const result = await this.profilingService.delete(Number(req.params.id));
         if (!result) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profiling not found");
         }
         const logData = {
            actioned_by: req.user?.id || 1,
            type: this.module,
            action: ACTION.DELETE,
            data: result || {},
            ip_address: req.headers['x-forwarded-for'] || req.ip,
            user_agent: req.headers['user-agent'],
            message: 'Profiling id: ' + req.params.id + ' deleted successfully.'
         }

         await logsService.create(logData);
         return new SuccessResponse(res, HttpStatusCode.OK, [], "Profiling deleted successfully");
      } catch (error: Error | any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }

   }
   async uploadFile(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
      try {
         if (!req.file) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "File field is required");
         }
         const response = await this.profilingService.uploadFile(req.file.path);
         if (!response) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "File not uploaded");
         }
         const logData = {
            actioned_by: req.user?.id || 1,
            type: this.module,
            action: ACTION.UPLOAD,
            data: response || {},
            ip_address: req.headers['x-forwarded-for'] || req.ip,
            user_agent: req.headers['user-agent'],
            message: 'Profiling file uploaded successfully.'
         }

         await logsService.create(logData);
         return new SuccessResponse(res, HttpStatusCode.CREATED, response, "File uploaded successfully");
      } catch (error: any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }
   }
   async changeStatus(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
      try {
         const id = Number(req.params.id);
         const status = req.body.status || '';
         if (!status) {
            return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "Status field is required");
         }
         const result = await this.profilingService.changeStatus(id, status);
         if (!result) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profiling not found");
         }
         const logData = {
            actioned_by: req.user?.id || 1,
            type: this.module,   
            action: ACTION.UPDATE,
            data: result || {},
            ip_address: req.headers['x-forwarded-for'] || req.ip,
            user_agent: req.headers['user-agent'],
            message: 'Profiling id: ' + id + ' status changed to: ' + req.body.status
         }

         await logsService.create(logData);
         return new SuccessResponse(res, HttpStatusCode.OK, [], "Profiling status changed successfully");
      } catch (error: Error | any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }
   }
}