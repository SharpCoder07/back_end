import Plan from "../models/plan";
import { BaseRepository } from "./base/base.repository";
import { log } from "../config/logger.config";
import { Op } from "sequelize";

export class PlansRepository extends BaseRepository<Plan> {
    public async planTable( search: string, limit: number, offset: number, sortBy: string, sortOrder: string): Promise<Plan[] | any> {
        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];

            const whereClause = search
                ? {
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                        { description: { [Op.like]: `%${search}%` } },
                        { label: { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};

            const totalRecords = await Plan.count();

            const filteredRecords = await Plan.count({ where: whereClause  });

            const plans = await Plan.findAll({
                where: whereClause,
                order,
                limit,
                offset,
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
            });

            return {
                totalRecords,
                filteredRecords,
                plans,
            };
        } catch (error: Error | any) {
            log.error("Error in fetching plans", error);
            throw error;
        }
    }

    public async show(id: number): Promise<Plan | any> {
        try {
            const result = await Plan.findByPk(id);
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching plan", error);
            throw error;
        }
    }

    public async create(data: any): Promise<Plan | any> {
        try {
            const result = await Plan.create(data);
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in creating plan", error);
            throw error;
        }
    }
    public async update(id: number, data: any): Promise<Plan | any> {
        try {
            const result = await Plan.findByPk(id);
            if (!result) {
                return false;
            }
            return await Plan.update(data, { where: { id: id } });
        } catch (error: Error | any) {
            log.error("Error in updating plan", error);
            throw error;
        }
    }
    public async destroy(id: number): Promise<Plan | any> {
        try {
        const result = await Plan.findByPk(id);                
            if (!result) {
                return false;
            }
            return await Plan.destroy({ where: { id: id } });
        } catch (error: Error | any) {
            log.error("Error in deleting plan", error);
            throw error;
        }
    }
}