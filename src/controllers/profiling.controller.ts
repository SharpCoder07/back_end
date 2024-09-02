import { Request, Response } from "express";
import { ProfilingService } from "../services/profiling.service";
import { CreateProfilingDto, UpdateProfilingDto } from "../dtos/profiling.dto";
export class ProfilingController {

   constructor(protected profilingService: ProfilingService) { }
   async index(req: Request, res: Response) {
      try {
         const result = await this.profilingService.index();

         return res.status(200).json({ status: true, data: result });
      } catch (error: Error | any) {
         // Catch and return the error response
         return res.status(500).json({ status: false, message: error.message });
      }
   }

   async show(req: Request, res: Response) {
      try {
         const result = await this.profilingService.show(Number(req.params.id));
         return res.status(200).json({ status: true, message: "Profiling data retrieved successfully", data: result });
      } catch (error: Error | any) {
         // Catch and return the error response
         return res.status(500).json({ status: false, message: error.message });
      }

   }
   async create(req: Request, res: Response) {
      try {
         const dto:CreateProfilingDto= req.body.data;
         const result = await this.profilingService.create(dto);
         return res.status(201).json({ status: true, message: 'Profiling created successfully', data: result });
      } catch (error: Error | any) {
         // Catch and return the error response
         return res.status(500).json({ status: false, message: error.message });
      }

   }

   async update(req: Request, res: Response) {
      try {
         const dto: UpdateProfilingDto = req.body.data;
         const result = await this.profilingService.update(Number(req.params.id), dto);
         return res.status(200).json({ status: true, message: 'Profiling updated successfully', data: result });
      } catch (error: Error | any) {
         // Catch and return the error response
         return res.status(500).json({ status: false, message: error.message });
      }

   }

   async delete(req: Request, res: Response) {
      try {
         const result = await this.profilingService.delete(Number(req.params.id));
         return res.status(200).json({ status: true, message:'Profiling deleted successfully' });
      } catch (error: Error | any) {
         // Catch and return the error response
         return res.status(500).json({ status: false, message: error.message });
      }

   }

}