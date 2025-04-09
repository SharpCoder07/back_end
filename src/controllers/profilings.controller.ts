import { Request, Response } from "express";
import { ProfilingService } from "../services/profiling.service";
import { CreateProfilingDto, UpdateProfilingDto, ProfilingStatusChangeDto } from "../dto/profiling.dto";
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ProfilingAllowedFields } from "../utils/enum.data";

export class ProfilingsController {
   protected profilingService: ProfilingService

   constructor() {
      this.profilingService= new ProfilingService();
   }
   async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
      try {
         const { search = '', limit = '10', offset = '0', sortBy = 'id', sortOrder = 'ASC', filters, type = '' } = req.query || {};
         const result = await this.profilingService.findAll(search as string, limit ? parseInt(limit as string,) : 10, offset ? parseInt(offset as string) : 0, sortBy as string, sortOrder as string, filters as any, type as string);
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
         if(result){
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Profiling updated successfully");
         }
         else {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profiling not found");
         }
      } catch (error: Error | any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }
   }

   async delete(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
      try {
         const result = await this.profilingService.delete(Number(req.params.id), req.body.data || {});
         if (!result) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profiling not found");
         }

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
         const response = await this.profilingService.uploadFile(req.file.path, req.body.data || {});
         if (!response) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "File not uploaded");
         }

         return new SuccessResponse(res, HttpStatusCode.CREATED, response, "File uploaded successfully");
      } catch (error: any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }
   }
   async changeStatus(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
      try {
         const id = Number(req.params.id);
         const data = req.body.data || {};
         const dto = plainToClass(ProfilingStatusChangeDto, { ...data, id: id });
         const errors = await validate(dto);

         if (errors.length > 0) {
            return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
         }

         const result = await this.profilingService.changeStatus(id, req.body.data);
         if (!result) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profiling not found");
         }

         return new SuccessResponse(res, HttpStatusCode.OK, result, "Profiling status changed successfully");
      } catch (error: Error | any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }
   }
   public async assignProfilingToUser(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
      try {
         const id = Number(req.params.id);
         const userIds = req.body?.data?.assigned_to;
         if (!userIds) {
            return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "The assigned_to field is required");
         }
         const result = await this.profilingService.assignProfilingToUser(id, req.body.data);
         if (!result) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profiling not assigned");
         }
         return new SuccessResponse(res, HttpStatusCode.OK, [], "Profiling assigned successfully");
      } catch (error: Error | any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }
   }
   public getListByField = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
      try {
         const { search = '', field } = req.query || {};
            if (!ProfilingAllowedFields.includes(field as string)) {
                throw new Error("Invalid field name");
            }
         const result = await this.profilingService.getListByField(search as string, field as string);
         return new SuccessResponse(res, HttpStatusCode.OK, result, "Profilings retrieved successfully");
      } catch (error: Error | any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }
   }
}