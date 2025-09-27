import { VendorRepository } from "../repositories/vendor.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";
import Vendor from "../models/vendor";
import { BaseService } from "./base.service";

export class VendorService {
    protected vendorRepository: VendorRepository;
    protected logService: SystemLogsService;

    constructor() {
        this.vendorRepository = new VendorRepository();
        this.logService = new SystemLogsService();
    }

    /**
     * Retrieves a list of vendors.
     * @returns A promise that resolves to an array of Vendor objects.
     */
    public async vendorList(): Promise<Vendor[]> {
        try {
            return await this.vendorRepository.list();
        } catch (error: Error | any) {
            log.error("Error in VendorService vendorList method", error);
            throw new Error(error);
        }
    }

    /**
     * Retrieves all vendors.
     * @returns A promise that resolves to an array of Vendor objects.
     */
    public async getAll(args: any): Promise<Vendor[]> {
        try {
            return await this.vendorRepository.getAll(args.limit, args.offset, args.search, args.filter, args.orderBy, args.sortOrder);
        } catch (error: Error | any) {
            log.error("Error in VendorService getAllVendors method", error);
            throw new Error(error);
        }
    }

    public async getVendorFieldValues(args: any): Promise<Vendor[]>{
        try {
            return await this.vendorRepository.getVendorFieldValues(args.field, args.search, args.orderBy, args.sortOrder);
        } catch (error: Error | any) {
            log.error("Error in VendorService getVendorFieldValue method", error);
            throw new Error(error);
        }
    }

    /**
     * Creates a new vendor.
     * @param attributes - The attributes of the vendor to create.
     * @returns A promise that resolves to the created Vendor object.
     */
    public async create(attributes: any, contextAttribs: any): Promise<Vendor> {
        try {
            const vendor = await this.vendorRepository.create(attributes);
            if (vendor) {
                const logData = {
                    actioned_by: contextAttribs.user?.id || '',
                    type: 'vendor',
                    type_id: vendor.id || null,
                    action: ACTION.CREATE,
                    data: attributes || {},
                    ip_address: contextAttribs.ipAddress,
                    user_agent: contextAttribs.userAgent,
                    message: 'Vendor created successfully'
                };
                await this.logService.create(logData);
                return vendor;
            }
            throw new Error("Vendor creation failed");
        } catch (error: Error | any) {
            log.error("Error in VendorService create method", error);
            throw new Error(error);
        }
    }

    /**
     * Retrieves a vendor by its ID.
     * @param id - The ID of the vendor to retrieve.
     * @returns A promise that resolves to a Vendor object or null if not found.
     */
    public async getById(id: number | string): Promise<Vendor | null> {
        try {
            return await this.vendorRepository.getById(id);
        } catch (error: Error | any) {
            log.error("Error in VendorService getVendorById method", error);
            throw new Error(error);
        }
    }

    /**
     * Updates a vendor by its ID.
     * @param id - The ID of the vendor to update.
     * @param attributes - The attributes to update.
     * @returns A promise that resolves to the updated Vendor object or null if not found.
     */
    public async update(id: number | string, attributes: any, contextAttribs: any): Promise<Vendor | null> {
        try {
            const existingVendor = await this.vendorRepository.getById(id);
            if (!existingVendor) {
                throw new Error("Vendor not found");
            }
            const updatedVendor = await this.vendorRepository.update(id, attributes);
            if (updatedVendor) {
                const logData = {
                    actioned_by: contextAttribs.user?.id || '',
                    type: 'vendor',
                    type_id: existingVendor.id || null,
                    action: ACTION.UPDATE,
                    data: attributes || {},
                    ip_address: contextAttribs.ipAddress,
                    user_agent: contextAttribs.userAgent,
                    message: 'Vendor updated successfully'
                };
                await this.logService.create(logData);
                return updatedVendor;
            }
            throw new Error("Vendor update failed");
        } catch (error: Error | any) {
            log.error("Error in VendorService update method", error);
            throw new Error(error);
        }
    }

    /**
     * Deletes a vendor by its ID.
     * @param id - The ID of the vendor to delete.
     * @param attributes - Additional attributes for logging.
     * @returns A promise that resolves to true if deletion was successful, otherwise false.
     */
    public async delete(id: number | string, contextAttribs: any): Promise<boolean | any> {
        try {
            const vendor = await this.vendorRepository.getById(id);
            if (!vendor) {
                throw new Error("Vendor not found");
            }
            const deleted = await this.vendorRepository.delete(id);
            if (deleted) {
                const logData = {
                    actioned_by: contextAttribs.user?.id || '',
                    type: 'vendor',
                    type_id: vendor.id || null,
                    action: ACTION.DELETE,
                    data: id || {},
                    ip_address: contextAttribs.ipAddress,
                    user_agent: contextAttribs.userAgent,
                    message: 'Vendor deleted successfully'
                };
                await this.logService.create(logData);
                return true;
            }
            throw new Error("Vendor deletion failed");
        } catch (error: Error | any) {
            log.error("Error in VendorService delete method", error);
            throw new Error(error);
        }
    }

    /**
     * Changes the status of a vendor.
     * @param id - The ID of the vendor to change status.
     * @param status - The new status to set.
     * @param attributes - Additional attributes for logging.
     * @returns A promise that resolves to the updated Vendor object or null if not found.
     */
    public async changeStatus(id: number | string, attributes: any, contextAttribs: any): Promise<Vendor | null> {
        try {
            const vendor = await this.vendorRepository.getById(id);
            if (!vendor) {
                throw new Error("Vendor not found");
            }
            const updatedVendor = await this.vendorRepository.update(id, attributes);
            if (updatedVendor) {
                const logData = {
                    actioned_by: contextAttribs.user?.id || '',
                    type: 'vendor',
                    type_id: vendor.id || null,
                    action: ACTION.CHANGE_STATUS,
                    data: attributes || {},
                    ip_address: contextAttribs.ipAddress,
                    user_agent: contextAttribs.userAgent,
                    message: `Vendor status changed to ${attributes.status}`
                };
                await this.logService.create(logData);
                return updatedVendor;
            }
            throw new Error("Vendor status change failed");
        } catch (error: Error | any) {
            log.error("Error in VendorService changeStatus method", error);
            throw new Error(error);
        }
    }
}