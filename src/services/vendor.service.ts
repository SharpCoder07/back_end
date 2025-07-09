import { VendorRepository } from "../repositories/vendor.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";
import Vendor from "../models/vendor";
import { BaseService } from "./base.service";

export class VendorService {
    protected vendorRepository: VendorRepository;

    constructor() {
        this.vendorRepository = new VendorRepository();
    }

    public async vendorList(search: string) {
        try {
            return await this.vendorRepository.list(search);
        } catch (error: Error | any) {
            log.error("Error in VendorService vendorList method", error);
            throw new Error(error.message);
        }
    }

}