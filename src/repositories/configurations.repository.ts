import { Configurations } from "../models/configurations";
import { Op } from "sequelize";
import { BaseRepository } from "./base/base.repository";
import { applyFilters } from "../shared/applyFilters.helper";
export class ConfigurationRepository extends BaseRepository<Configurations> {
    public async index(): Promise<Configurations[]> {
        try {
            const result = await Configurations.findAll();
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async show(id: number): Promise<Configurations> {
        try {
            const result = await Configurations.findByPk(id, { attributes: ["id", "name", "type", "value"] });
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async create(data: any): Promise<Configurations> {
        try {
            const existConfiguration = await Configurations.findOne({ where: { name: data.name, company_id: data.company_id, type: data.type, status:'active' } });
            if (existConfiguration) {
                throw new Error("Configuration already exists");
            }
            const result = await Configurations.create({
                name: data.name,
                type: data.type,
                value: data.value,
                company_id: data.company_id
            });
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async update(id: number, data: any): Promise<Configurations | any> {
        try {
            const configuration = await Configurations.update({ ...data }, { where: { id } });
            return await Configurations.findByPk(id);
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async delete(id: number): Promise<number | any> {
        try {
            const result = await Configurations.destroy({ where: { id: id } });
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async configurationTable(search: string, sortBy: string, sortOrder: string, limit: number, offset: number, filters: any): Promise<{ totalRecords: number; filteredRecords: number; configuration: any[]; }> {
        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];
            const whereClause = search
                ? {
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                        { type: { [Op.like]: `%${search}%` } },
                        { value: { [Op.like]: `%${search}%` } }
                    ]
                }
                : {};
            const totalRecords = await Configurations.count();
            const filteredRecords = await Configurations.count({ where: whereClause });

            const configurations = await Configurations.findAll({
                where: whereClause,
                order,
                limit,
                offset,
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
            });
            if (filters) {
                const allowedFilters = ['name', 'type', 'value'];
                applyFilters(filters, whereClause, allowedFilters);
            }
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
                configuration: parsedConfigurations
            };
        } catch (error) {
            throw new Error(`${error.message}`);
        }
    }
    public async getConfigurationByModules() {
        const configurations = await Configurations.findAll({ where: { type: "module" }, attributes: ["id", "name", "type", "value"] });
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
    }
}