import { log } from "../config/logger.config";
import CustomerCategory from "../models/customer.category";
import { CustomerCategoryAllowedFields, LIMIT, OFFSET, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import { applyFilters } from "../utils/filters.helper";
import { BaseRepository } from "./base.repository";
import { Op } from "sequelize";
import fs from "fs";
import path from "path";

export class CustomerCategoryRepository extends BaseRepository<CustomerCategoryRepository> {
    public async getAll(attributes?: any): Promise<CustomerCategory[] | any> {
        try {
            const { search = "", limit, offset, sortBy = SORT_BY, sortOrder = SORT_ORDER, filters } = attributes;
            const pageLimit = Number(limit) > 0 ? Number(limit) : LIMIT;
            const pageOffset = Number(offset) >= 0 ? Number(offset) : OFFSET;
            const whereClause: any = search
                ? {
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                        { status: { [Op.like]: `%${search}%` } },
                        { '$parent.name$': { [Op.like]: `%${search}%` } }
                    ]
                }
                : {};
            if (filters) {
                applyFilters(filters, whereClause, CustomerCategoryAllowedFields);
            }
            const includeClause = [
                {
                    model: CustomerCategory,
                    as: 'parent',
                    attributes: ['id', 'name'],
                    required: false
                }
            ]
            const totalRecords = await CustomerCategory.count();
            const filteredRecords = await CustomerCategory.count({ where: whereClause, include: includeClause });
            const totalPages = Math.ceil(filteredRecords / pageLimit);
            const currentPage = pageOffset / pageLimit + 1;
            const categories = await CustomerCategory.findAll({
                where: whereClause,
                order: [[sortBy, sortOrder]],
                limit: pageLimit,
                offset: pageOffset,
                include: includeClause,
                logging: true
            });
            return { categories, totalRecords, filteredRecords, totalPages, currentPage };
        } catch (error: any) {
            log.error("Error fetching customer categories:", error);
            throw new Error(error);
        }
    }

    public async show(id: number): Promise<CustomerCategory | any> {
        try {
            return await CustomerCategory.findByPk(id, {
                include: [
                    {
                        model: CustomerCategory,
                        as: 'parent',
                        attributes: ['id', 'name']
                    }
                ]
            });
        } catch (error: any) {
            log.error("Error in fetching customer category:", error);
            throw new Error(error);
        }
    }

    public async create(data: any): Promise<CustomerCategory | any> {
        try {
            return await CustomerCategory.create(data);
        } catch (error: any) {
            log.error("Error in creating customer category:", error);
            throw new Error(error);
        }
    }

    public async update(id: number, data: any): Promise<CustomerCategory | any> {
        try {
            const existingCategory = await CustomerCategory.findByPk(id);
            if (!existingCategory) throw new Error("Customer category not found");
            const newFile = data.icon;

            if (newFile && existingCategory.icon) {
                this.deleteFile(existingCategory.icon);
            }

            if (newFile) data.icon = newFile;

            await existingCategory.update(data);
            return this.show(id);
        } catch (error: any) {
            log.error("Error in updating customer category:", error);
            throw new Error(error.message || error);
        }
    }

    private deleteFile(filePath: string): void {
        try {
           const absolutePath = path.resolve(__dirname, '../../public', filePath.replace(/^uploads[\/\\]/, ''));
            if (fs.existsSync(absolutePath)) {
                fs.unlinkSync(absolutePath);
            }
        } catch (err) {
            log.warn(`Failed to delete file: ${filePath}`, err);
        }
    }


    public async delete(id: number): Promise<CustomerCategory | any> {
        try {
            return await CustomerCategory.destroy({ where: { id: id } });
        } catch (error: any) {
            log.error("Error in deleting customer category:", error);
            throw new Error(error);
        }
    }

    public async list(attributes: any) {
        try {
            const { search = '', type = '' } = attributes;
            const whereClause: any = {
                status: 'active',
            };
            if (search !== '' && search !== undefined) {
                whereClause.name = { [Op.like]: `%${search}%` };
            }
            if (type !== '' && type !== undefined) {
                whereClause.type = type;
            }

            return await CustomerCategory.findAll({
                where: whereClause,
                attributes: ['id', 'name', 'parent_id'],
                order: [['name', 'ASC']],
                include: [
                    {
                        model: CustomerCategory,
                        as: 'parent',
                        attributes: ['id', 'name']
                    }
                ]
            });
        } catch (error: any) {
            log.error("Error in fetch list customer category:", error);
            throw new Error(error);
        }
    }
}