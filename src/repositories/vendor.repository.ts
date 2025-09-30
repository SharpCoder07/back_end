import { Op } from "sequelize";
import Vendor from "../models/vendor";
import { BaseRepository } from "./base/base.repository";
import User from "../models/user";
import { build } from "../utils/query.builder";
import { applyDateRangeFilter, applyFilters } from "../utils/filters.helper";
import { VendorAllowedFields } from "../utils/enum.data";

export class VendorRepository extends BaseRepository<Vendor> {

    protected relationModels = {
        createdBy: User,
    };
    /**
     * @returns A promise that resolves to an array of Vendor objects.
     * Retrieves a list of vendors with basic attributes.
     */
    public async list(): Promise<Vendor[] | any> {
        try {
            return await Vendor.findAll({
                order: [["id", "DESC"]],
                attributes: ["id", "company"]
            });
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    /**
     * Retrieves all vendors with detailed attributes.
     * @returns A promise that resolves to an array of Vendor objects.
     */
    public async  getAll(limit: number = 20, offset: number = 0, search: string = '', filter: any = {}, orderBy: string = 'createdAt', sortOrder: 'ASC' | 'DESC' = 'DESC'): Promise<Vendor[] | any> {
        try {
            let whereClause: any = search
                ? {
                    [Op.or]: [
                        { company: { [Op.like]: `%${search}%` } },
                        { company_type: { [Op.like]: `%${search}%` } },
                        { gst_no: { [Op.like]: `%${search}%` } },
                        { official_phone: { [Op.like]: `%${search}%` } },
                        { official_email: { [Op.like]: `%${search}%` } },
                        { website: { [Op.like]: `%${search}%` } },
                        { currency: { [Op.like]: `%${search}%` } },
                        { address: { [Op.like]: `%${search}%` } },
                        { city: { [Op.like]: `%${search}%` } },
                        { state: { [Op.like]: `%${search}%` } },
                        { zipcode: { [Op.like]: `%${search}%` } },
                        { country: { [Op.like]: `%${search}%` } },
                        { employee_count: { [Op.like]: `%${search}%` } },
                        { '$createdBy.name$': { [Op.like]: `%${search}%` } },
                    ]
                }
                : {};  
            if (filter) {
                applyFilters(filter, whereClause, VendorAllowedFields);
            }
            if (filter.start_date && filter.end_date) {
                applyDateRangeFilter(filter, 'start_date', 'end_date', 'createdAt', whereClause);
            }
            const includeModels = [
                { model: User, as: 'createdBy', attributes: ['id', 'name'] },
            ];            
            const {count, rows} = await Vendor.findAndCountAll({
                attributes: {
                    exclude: ["updatedAt", "deletedAt"]
                },
                where: { ...whereClause },
                include: includeModels,
                order: [[orderBy, sortOrder]],
                limit,
                offset,
                raw: true,
                subQuery: false,
            });
            const pages = Math.ceil(count / limit);
            const current = Math.floor(offset / limit) + 1;
            const hasNextPage = current < pages;
            const hasPrevPage = current > 1;
            const totalRecords = await Vendor.count();
            return {
                total: totalRecords,
                filtered: count,
                pages,
                current,
                limit,
                hasNextPage,
                hasPrevPage,
                data: rows
            };
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async getVendorFieldValues(field: string = 'company', search: string = '', orderBy: string = 'company', sortOrder: 'ASC' | 'DESC' = 'ASC' ): Promise<Vendor[] | any>{
        try {    
            if (!Object.keys(Vendor.getAttributes()).includes(field)) {
                throw new Error(`Invalid field: ${field}`);
            }

            const result = await Vendor.findAll({
                attributes: [field], 
                where:  { [field]: { [Op.like]: `%${search}%` } },
                order: [[orderBy, sortOrder]],
                group: [field],
                raw: true
            });
            return result.map((res) => ({
                value: (res as Record<string, any>)[field],
            }));
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    /**
     * Retrieves a vendor by its ID.
     * @param id - The ID of the vendor to retrieve.
     * @returns A promise that resolves to a Vendor object or null if not found.
     */
    public async getById(id: number | string): Promise<Vendor | null> {
        try {
            return await Vendor.findOne({
                where: { id },
                attributes: {
                    exclude: ["updatedAt", "deletedAt"]
                },
                include: [{ model: User, as: 'createdBy', attributes: ['id', 'name'], required: false }],
            });
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    /**
     * Creates a new vendor.
     * @param attributes - The attributes of the vendor to create.
     * @returns A promise that resolves to the created Vendor object.
     */
    public async create(attributes: any): Promise<Vendor> {
        try {
            return await Vendor.create(attributes);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    /**
     * Updates a vendor by its ID.
     * @param id - The ID of the vendor to update.
     * @param attributes - The attributes to update.
     * @returns A promise that resolves to the updated Vendor object or null if not found.
     */
    public async update(id: number | string, attributes: any): Promise<Vendor> {
        try {
            const vendor = await this.getById(id);
            if (!vendor) {
                throw new Error(`Vendor with id ${id} not found`);
            }
            return await vendor.update(attributes);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    /**
     * Deletes a vendor by its ID.
     * @param id - The ID of the vendor to delete.
     * @returns A promise that resolves to the number of affected rows.
     */
    public async delete(id: number | string): Promise<boolean | any> {
        try {
            const result = await Vendor.destroy({
                where: { id }
            });
            if (!result) {
                throw new Error(`Vendor with id ${id} not found`);
            }
            return result;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
}