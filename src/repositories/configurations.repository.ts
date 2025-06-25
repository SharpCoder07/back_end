import { Configurations } from "../models/configurations";
import { Op } from "sequelize";
import { BaseRepository } from "./base/base.repository";
import { applyFilters } from "../utils/filters.helper";
import { log } from "../config/logger.config";
import { LIMIT, OFFSET, SORT_BY, SORT_ORDER } from "../utils/enum.data";
export class ConfigurationRepository extends BaseRepository<Configurations> {

    public async show(id: number): Promise<Configurations | null | any> {
        try {
            const result = await Configurations.findByPk(id, { attributes: ["id", "name", "type", "value"] });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching configurations", error);
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<Configurations> {
        try {
            const existConfiguration = await Configurations.findOne({ where: { name: data.name, company_id: data.company_id || null, type: data.type, status: 'active' } });
            if (existConfiguration) {
                throw new Error("Configuration already exists");
            }
            const result = await Configurations.create(data);
            return result;
        } catch (error: Error | any) {
            log.error("Error in creating configurations", error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<Configurations | any> {
        try {
            const configuration = await Configurations.update({ ...data }, { where: { id } });
            return await Configurations.findByPk(id);
        } catch (error: Error | any) {
            log.error("Error in updating configurations", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<number | any> {
        try {
            const result = await Configurations.destroy({ where: { id: id } });
            return result;
        } catch (error: Error | any) {
            log.error("Error in deleting configurations", error);
            throw new Error(error.message);
        }
    }

    public async findAll( params: any ): Promise<Configurations[] | any> {
        try {
            const { search, limit, offset, sortBy = SORT_BY, sortOrder = SORT_ORDER, settingType, filters, name } = params;
            const pageLimit = Number(limit) > 0 ? Number(limit) : LIMIT;
            const pageOffset = Number(offset) > 0 ? Number(offset) : OFFSET;
            let whereClause: any = {};

            if (settingType) {
                whereClause.type = settingType;
            }
            if (name ) {
                 whereClause.name = name;
            }

            if (search) {
                whereClause = {
                    ...whereClause,
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                        { type: { [Op.like]: `%${search}%` } },
                        { value: { [Op.like]: `%${search}%` } }
                    ]
                };
            }

            if (filters) {
                const allowedFilters = ['name', 'type', 'value'];
                applyFilters(filters, whereClause, allowedFilters);
            }

            const totalRecords = await Configurations.count();
            const filteredRecords = await Configurations.count({ where: whereClause });
            const totalPages = Math.ceil(filteredRecords / pageLimit);
            const currentPage = pageOffset / pageLimit + 1;
            const configurations = await Configurations.findAll({
                where: whereClause,
                order: [[sortBy, sortOrder]],
                limit: pageLimit,
                offset: pageOffset,
            });

            const parsedConfigurations = configurations.map((config: any) => {
                const { dataValues } = config;
                let parsedValue;
                try {
                    parsedValue = JSON.parse(dataValues.value);
                } catch {
                    parsedValue = dataValues.value;
                }
                return {
                    ...dataValues,
                    value: parsedValue
                };
            });

            return {
                totalRecords,
                filteredRecords,
                totalPages,
                currentPage,
                configuration: parsedConfigurations
            };
        } catch (error: any) {
            log.error("Error in fetching configurations", error);
            throw new Error(error.message);
        }
    }

    public async getCompanyModules(data: { type: string; id: number, name: string }) {
        try {
            const configurations = await Configurations.findAll({
                attributes: ["id", "name", "type", "value"],
                where: { name: data.name, type: data.type, company_id: data.id },
            });
        
            const parsedConfigurations = configurations.map((config) => {
                const { dataValues } = config;
                let parsedValue;
                try {
                    parsedValue = JSON.parse(dataValues.value);
                } catch {
                    parsedValue = dataValues.value;
                }
        
                return {
                    ...dataValues,
                    value: parsedValue
                };
            });
        
            return parsedConfigurations;
        } catch (error: any) {
            log.error("Error in fetching configurations", error);
            throw new Error(error.message);
        }
    }
    
}