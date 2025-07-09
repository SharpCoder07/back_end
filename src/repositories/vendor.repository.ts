import { Op } from "sequelize";
import Vendor from "../models/vendor";
import { BaseRepository } from "./base/base.repository";

export class VendorRepository extends BaseRepository<Vendor> {

    public async list(search: string): Promise<Vendor[] | any> {
        try {
            let whereClause: any = {
                status: { [Op.eq]: 'active' }
            };

            if (search) {
                whereClause.company = { [Op.like]: `%${search}%` };
            }

            return await Vendor.findAll({
                where: whereClause,
                order: [["id", "DESC"]],
                attributes: ["id", "company"]
            });
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

}