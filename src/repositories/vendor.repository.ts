import { Op } from "sequelize";
import Vendor from "../models/vendor";
import { BaseRepository } from "./base/base.repository";
import User from "../models/user";
import { build } from "../utils/query.builder";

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
    public async getAll(limit: number = 10, offset: number = 0, search: string = '', filter: any = {}): Promise<Vendor[] | any> {
        try {
            build(limit, offset, search, filter, this.relationModels, []);  
            return await Vendor.findAll({
                order: [["id", "DESC"]],
                attributes: {
                    exclude: ["updatedAt", "deletedAt"]
                }
            });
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
                }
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