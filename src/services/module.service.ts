import { ModuleRepository } from "../repositories/module.repository";
import { log } from "../config/logger.config";
import { SystemLogsService } from './system.logs.services';
import { ACTION } from "../utils/enum.data";

export class ModuleService {
   protected moduleRepository: ModuleRepository;
   protected systemLogsService: SystemLogsService;
   protected module = "module";
   constructor() {
      this.moduleRepository = new ModuleRepository();
      this.systemLogsService = new SystemLogsService();
   }
   public async index() {
      try {
         return await this.moduleRepository.index();
      } catch (error: Error | any) {
         log.error("Error in ModuleService index method", error);
         throw error;
      }
   }
   public async show(id: number | any) {
      try {
         return await this.moduleRepository.show(id);
      } catch (error: Error | any) {
         log.error("Error in ModuleService show method", error);
         throw new Error(error.message);
      }
   }
   public async create(data: any) {
      try {
         const result = await this.moduleRepository.create(data);
         const logData = {
            actioned_by: data.user.id,
            type: this.module,
            type_id: data.id,
            action: ACTION.CREATE,
            data: data || {},
            ip_address: data.ipAddress,
            user_agent: data.userAgent,
            message: 'Module created successfully'
         }
         await this.systemLogsService.create(logData);
         return result;

      } catch (error: Error | any) {
         log.error("Error in ModuleService create method", error);
         throw new Error(error.message);
      }
   }
   public async update(id: number, data: any) {
      try {
         const result = await this.moduleRepository.update(id, data);
         if (!result) {
            throw new Error("Module not found");
         } else {
            const logData = {
               actioned_by: data.user.id,
               type: this.module,
               type_id: data.id,
               action: ACTION.UPDATE,
               data: data || {},
               ip_address: data.ipAddress,
               user_agent: data.userAgent,
               message: 'Module updated successfully'
            }
            await this.systemLogsService.create(logData);
         }
         return result;
      } catch (error: Error | any) {
         log.error("Error in ModuleService update method", error);
         throw new Error(error.message);
      }
   }
   public async destroy(id: number, data:any) {
      try {
         const result =  await this.moduleRepository.destroy(id);
         if (!result) {
            throw new Error("Module not found");
         } else {
            const logData = {
               actioned_by: data.user.id,
               type: this.module,
               type_id: data.id,
               action: ACTION.DELETE,
               data: data || {},
               ip_address: data.ipAddress,
               user_agent: data.userAgent,
               message: 'Module deleted successfully'
            }
            await this.systemLogsService.create(logData);
         }
         return result;
      } catch (error: Error | any) {
         log.error("Error in ModuleService destroy method", error);
         throw new Error(error.message);
      }
   }

   public async list(attributes?: string) {
      try {
         return await this.moduleRepository.list(attributes);
      } catch (error: Error | any) {
         log.error("Error in ModuleService list method", error);
         throw new Error(error.message);
      }
   }
}