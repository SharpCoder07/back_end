import { Op } from "sequelize";
import Vendor from "../models/vendor";
import { BaseRepository } from "./base/base.repository";

export class VendorRepository extends BaseRepository<Vendor> {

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

}