import { Request, Response } from "express";
import { ProfilingService } from "../services/profiling.service";
import { CreateProfilingDto, UpdateProfilingDto } from "../dto/profiling.dto";
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";

export class ProfilingController {

   constructor(protected profilingService: ProfilingService) { }
   async index(req: Request, res: Response) {
      try {
         const result = await this.profilingService.index();
         if (!result) {
            return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Profiling not found" });
         }

         return res.status(HttpStatusCode.OK).json({ status: true, message: "Profiling data retrieved successfully", data: result });
      } catch (error: Error | any) {
         // Catch and return the error response
         return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message });
      }
   }

   async show(req: Request, res: Response) {
      try {
         const result = await this.profilingService.show(Number(req.params.id));
         if(!result) {
            return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Profiling not found" });
         }
         return res.status(HttpStatusCode.OK).json({ status: true, message: "Profiling data retrieved successfully", data: result });
      } catch (error: Error | any) {
         // Catch and return the error response
         return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message });
      }

   }
   async create(req: Request, res: Response) {
      try {
         const data = req.body.data || {};
         const dto = plainToClass(CreateProfilingDto, data);
         const errors = await validate(dto);

         if (errors.length > 0) {
            return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).send({
               status: false,
               errors: errors.map(err => ({
                  field: err.property,
                  error: err.constraints
               }))
            });
         }
         const result = await this.profilingService.create(dto);
         if (!result) {
            return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: 'Profiling not created' });
         }
         return res.status(HttpStatusCode.CREATED).json({ status: true, message: 'Profiling created successfully' });
      } catch (error: Error | any) {
         return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message });
      }

   }

   async update(req: Request, res: Response) {
      try {
         const id = Number(req.params.id);
         const data = req.body.data || {};
         const dto = plainToClass(UpdateProfilingDto, { ...data, id: id });
         const errors = await validate(dto);

         if (errors.length > 0) {
            return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({
               errors: errors.map(err => ({
                  field: err.property,
                  error: err.constraints
               }))
            });
         }
         const result = await this.profilingService.update(Number(req.params.id), dto);
         return res.status(HttpStatusCode.OK).json({ status: true, message: 'Profiling updated successfully' });
      } catch (error: Error | any) {
         // Catch and return the error response
         return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message });
      }

   }

   async delete(req: Request, res: Response) {
      try {
         const result = await this.profilingService.delete(Number(req.params.id));
         return res.status(HttpStatusCode.OK).json({ status: true, message: 'Profiling deleted successfully' });
      } catch (error: Error | any) {
         // Catch and return the error response
         return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message });
      }

   }
   async uploadFile(req: Request, res: Response) {
      try {
         if (!req.file) {
            return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, message: 'The file field is required' });
         }
         const response = await this.profilingService.uploadFile(req.file.path);
         res.status(HttpStatusCode.CREATED).send({ status: true, message: "File uploaded successfully", data: response });
      } catch (error: any) {
         res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).send({ status: false, message: "Something went wrong", error: error.message });
      }
   }
   async getProfilingTable(req: Request, res: Response) {
      try {
         const { search, limit, offset, sortBy, sortOrder } = req.body;
         const filters: any = req.query.filters || {};
         const result = await this.profilingService.getProfilingTable(
            search,
            limit ? parseInt(limit) : 10,
            offset ? parseInt(offset) : 0,
            sortBy,
            sortOrder,
            filters
         );
         if (!result) {
            return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: 'Profiling not found' });
         }
         return res.status(HttpStatusCode.OK).json({ status: true, data: result });
      } catch (error: Error | any) {
         // Catch and return the error response
         return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message });
      }
   }
   async changeStatus(req: Request, res: Response) {
      try {
         const result = await this.profilingService.changeStatus(Number(req.params.id), req.body.status);
         if (!result) {
            return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, data: { message: 'Profiling not found' } });
         }
         return res.status(HttpStatusCode.OK).json({ status: true, message: 'Profiling status changed successfully'});
      } catch (error: Error | any) {
         return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, error: error.message, data: {  } });
      }
   }
}