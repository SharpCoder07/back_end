import { log } from "../config/logger.config";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { GatepassRepository } from "../repositories/gatepass.repository";

const logsService = new SystemLogsService();
const gatepassRepository = new GatepassRepository();


export class GatepassService {
    public module: string;
    constructor() {
        this.module = "gatepass";
    }
    public index = async (search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) => {
        try {
            return await gatepassRepository.index(search, limit, offset, sortBy, sortOrder, filters);
        } catch (error: Error | any) {
            log.error("Error in GatepassService index method", error);
            throw new Error(error.message || "Error in fetching gatepasses");
        }
    }

    public show = async (id: number) => {
        try {
            return await gatepassRepository.show(id);
        } catch (error: Error | any) {
            log.error("Error in GatepassService show method", error);
            throw new Error(error.message || "Error in fetching gatepass");
        }
    }

    public create = async (data: any) => {
        try {
            const result = await gatepassRepository.create(data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: result.id,
                action: ACTION.CREATE,
                data: data || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: "Gatepass created successfully"
            };
            await logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error("Error in GatepassService create method", error);
            throw error;
        }
    }

    public update = async (id: number, data: any) => {
        try {
            const result = await gatepassRepository.update(id, data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id,
                action: ACTION.UPDATE,
                data: data || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: "Gatepass updated successfully"
            };
            await logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error("Error in GatepassService update method", error);
            throw error;
        }
    }

    public destroy = async (id: number) => {
        try {
            const result = await gatepassRepository.destroy(id);
            const logData = {
                actioned_by: id,
                type: this.module,
                type_id: id,
                action: ACTION.DELETE,
                data: {},
                message: "Gatepass deleted successfully"
            };
            await logsService.create(logData);
            return result;
        }
        catch (error: Error | any) {
            log.error("Error in GatepassService delete method", error);
            throw new Error(error.message || "Error in deleting gatepass");
        }
    }
}