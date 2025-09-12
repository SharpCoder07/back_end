import { Request, Response } from "express";
import { ProfilingService } from "../services/profiling.service";
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ProfilingAllowedFields } from "../utils/enum.data";
import { AssignProfilingDto } from "../dto/profiling/assign.profiling.dto";
import { ChangeProfilingStatusDto } from "../dto/profiling/change.status.profiling.dto";
import { CreateProfilingDto } from "../dto/profiling/create.profiling.dto";
import { UpdateProfilingDto } from "../dto/profiling/update.profiling.dto";
import {  ImportProfilingDto } from "../dto/profiling/import.profiling.dto";
import {  FvAssignProfilingDto } from "../dto/profiling/fv.assign.profiling.dto";

export class ProfilingsController {
   protected profilingService: ProfilingService

   constructor() {
      this.profilingService= new ProfilingService();
   }

   /** Get all profilings
    * @param req - Express request object
    * @param res - Express response object
    * @returns SuccessResponse or ErrorResponse
    */
   async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
      try {
         const attributes = req.query || {};
         attributes.user = req?.user;
         const result = await this.profilingService.findAll(attributes);

         return new SuccessResponse(res, HttpStatusCode.OK, result, "Profiling retrieved successfully");
      } catch (error: Error | any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }
   }

   /** Show a specific profiling
    * @param req - Express request object
    * @param res - Express response object
    * @returns SuccessResponse or ErrorResponse
    */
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

   /** Create a new profiling
    * @param req - Express request object
    * @param res - Express response object
    * @returns SuccessResponse or ErrorResponse or ValidationErrorResponse
    */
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

   /** Update a profiling
    * @param req - Express request object
    * @param res - Express response object
    * @returns SuccessResponse or ErrorResponse or ValidationErrorResponse
    */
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
         console.log("Update result:", result);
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
   
   /** Delete a profiling
    * @param req - Express request object
    * @param res - Express response object
    * @returns SuccessResponse or ErrorResponse
    */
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

   /** Upload a file for profiling import
    * @param req - Express request object
    * @param res - Express response object
    * @returns SuccessResponse or ErrorResponse or ValidationErrorResponse
    */
   public async uploadFile(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
      try {
         const file = req.file as Express.Multer.File || {};
         const dto = new ImportProfilingDto();
         dto.file = req.file as Express.Multer.File;
         const errors = await validate(dto);
         if (errors.length > 0) {
            return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
         }
         const response = await this.profilingService.uploadFile(file, req.body.data || {});
         if (!response) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "File not imported");
         }
         return new SuccessResponse(res, HttpStatusCode.CREATED, response, "File imported successfully");
      } catch (error: any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }
   }

   /** Change the status of a profiling
    * @param req - Express request object
    * @param res - Express response object
    * @returns SuccessResponse or ErrorResponse or ValidationErrorResponse
    */
   public async changeStatus(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
      try {
         const id = Number(req.params.id);
         const data = req.body.data || {};
         const dto = plainToClass(ChangeProfilingStatusDto, { ...data, id: id });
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
   
   /** Assign profiling to user
    * @param req - Express request object
    * @param res - Express response object
    * @returns SuccessResponse or ErrorResponse
    */
   public async assignProfilingToUser(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
      try {
         const id = Number(req.params.id);
         const data = req.body?.data || {};
         const userIdsDto = plainToClass(AssignProfilingDto, data);
         const errors = await validate(userIdsDto);
         if (errors.length > 0) {
            return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
         }

         const result = await this.profilingService.assignProfilingToUser(id, userIdsDto);
         if (!result) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profiling not assigned");
         }
         return new SuccessResponse(res, HttpStatusCode.OK, [], "Profiling assigned successfully");
      } catch (error: Error | any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }
   }

   /** Assign profiling to user for field visit
    * @param req - Express request object
    * @param res - Express response object
    * @returns SuccessResponse or ErrorResponse
    */
   public async fvAssignProfilingToUser(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
      try {
         const id = Number(req.params.id);
         const userIds = req.body?.data || {};
         const fvDto = plainToClass(FvAssignProfilingDto, userIds);
         const errors = await validate(fvDto);
         if (errors.length > 0) {
            return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
         }

         const result = await this.profilingService.fvAssignProfilingToUser(id, fvDto);
         if (!result) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profiling not assigned for field visit");
         }
         return new SuccessResponse(res, HttpStatusCode.OK, [], "Profiling field visit assigned successfully");
      } catch (error: Error | any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }
   }

   /** Get list of profilings by a specific field
    * @param req - Express request object
    * @param res - Express response object
    * @returns SuccessResponse or ErrorResponse
    */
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

   /** Get list of companies
    * @param req - Express request object
    * @param res - Express response object
    * @returns SuccessResponse or ErrorResponse
    */
   public getCompanies = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
      try {
         const params = req.query || {};
         const result = await this.profilingService.getCompanies(params);

         return new SuccessResponse(res, HttpStatusCode.OK, result, "Companies retrieved successfully");
      } catch (error: Error | any) {
         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
      }
   }
}