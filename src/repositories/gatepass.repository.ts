import Gatepass from "../models/gatepass";
import { BaseRepository } from "./base.repository";
import { Op } from "sequelize";
import { applyFilters } from "../utils/filters.helper";
import { LIMIT, OFFSET, SORT_BY, SORT_ORDER } from "../utils/enum.data";

export class GatepassRepository extends BaseRepository<Gatepass> {
    public index = async (search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<any> => {
        try {
            const whereClause = search
                ? {
                    [Op.or]: [
                        { label: { [Op.like]: `%${search}%` } },
                        { name: { [Op.like]: `%${search}%` } },
                        { description: { [Op.like]: `%${search}%` } },
                    ],
                } : {};
            if (filters) {
                const allowedFilters = ['name', 'label'];
                applyFilters(filters, whereClause, allowedFilters);
            }

            const totalRecords = await Gatepass.count();
            const filteredRecords = await Gatepass.count({ where: whereClause });
            const totalPages = Math.ceil(filteredRecords / limit);
            const currentPage = offset / limit + 1;

            const gatepass = await Gatepass.findAll({
                where: whereClause,
                order: [[sortBy || SORT_BY, sortOrder || SORT_ORDER]],
                limit: limit || LIMIT,
                offset: offset || OFFSET,
                //    include: [
                //        {
                //            model: Group,
                //            as: 'group',
                //            attributes: ['id', 'name']
                //        }
                //    ]
            });

            return {
                totalRecords,
                filteredRecords,
                totalPages,
                currentPage,
                perPage: limit,
                hasNextPage: currentPage < totalPages,
                hasPrevPage: currentPage > 1,
                gatepass,
            };

        } catch (error: Error | any) {
            throw new Error(error.message || "Error in fetching gatepasses");
        }
    };

    public show = async (id: number): Promise<Gatepass | any> => {
        try {
            return await Gatepass.findByPk(id);
        } catch (error: Error | any) {
            throw new Error(error.message || "Error in fetching gatepass");
        }
    };
    public create = async (data: any): Promise<Gatepass | any> => {
        try {
            return await Gatepass.create(data);
        } catch (error: Error | any) {
            throw new Error(error.message || "Error in creating gatepass");
        }
    };
    public update = async (id: number, data: any): Promise<Gatepass | any> => {
        try {
            return await Gatepass.update(data, { where: { id: id } });
        } catch (error: Error | any) {
            throw new Error(error.message || "Error in updating gatepass");
        }
    };
    public destroy = async (id: number): Promise<number | any> => {
        try {
            return await Gatepass.destroy({ where: { id: id } });
        } catch (error: Error | any) {
            throw new Error(error.message || "Error in deleting gatepass");
        }
    };
}