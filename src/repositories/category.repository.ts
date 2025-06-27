import Category from "../models/category";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";
import { applyFilters } from "../utils/filters.helper";
import { CategoryAllowedFields,LIMIT, OFFSET, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import { Op } from "sequelize";

export class CategoryRepository extends BaseRepository<Category> {
    public async findAllWithFilters(params: any): Promise<Category[] | any> {
        try {
            const { search = "", limit, offset, sortBy, sortOrder, filters } = params;
            const pageLimit = Number(limit) > 0 ? Number(limit) : LIMIT;
            const pageOffset = Number(offset) >= 0 ? Number(offset) : OFFSET;
            const whereClause: any = search
                ? {
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                        { description: { [Op.like]: `%${search}%` } }
                    ]
                }
                : {};
            if (filters) {
                applyFilters(filters, whereClause, CategoryAllowedFields);
            }
            const totalRecords = await Category.count();
            const filteredRecords = await Category.count({ where: whereClause });
            const totalPages = Math.ceil(filteredRecords / pageLimit);
            const currentPage = pageOffset / pageLimit + 1;
            const categories = await Category.findAll({
                where: whereClause,
                order: [[sortBy || SORT_BY, sortOrder || SORT_ORDER]],
                limit: pageLimit,
                offset: pageOffset
            });
            return { categories, totalRecords, filteredRecords, totalPages, currentPage };

        } catch (error: any) {
            log.error("Error to fetch data from category", error);
            throw new Error(error);

        }
    }

    public async show(id: number): Promise<Category | any> {
        try {
            const category = Category.findByPk(id);
            if (!category) {
                return false;
            }
            return category;

        } catch (error: any) {
            log.error("Error to fetch data from category by id", error);
            throw new Error(error);
        }
    }
    public async create(data: any): Promise<Category | any> {
        try {
            const category = await Category.create(data);
            if (!category) {
                return false;
            }
            return category;
        } catch (error: any) {
            log.error("Error to create category", error);
            throw new Error(error);
        }
    }
    public async update(id: number, data: any): Promise<Category | any> {
        try {
            const category = await Category.findByPk(id);
            if (!category) {
                return false;
            }
            return await Category.update(data, { where: { id: id } });
        } catch (error: any) {
            log.error("Error to update category", error);
            throw new Error(error);
        }
    }
    public async delete(id: number): Promise<Category | any> {
        try {
            const category = await Category.findByPk(id);
            if (!category) {
                return false;
            }
            return await Category.destroy({ where: { id: id } });

        } catch (error: any) {
            log.error("Error to delete category", error)
            throw new Error(error);
        }
    }
    public async categoryList(): Promise<Category | any> {
        try {
            const category = await Category.findAll({ attributes: ['id', 'name', 'type'], where: { status: 'active' } });
            if (!category) {
                return false;
            }
            return category;
        } catch (error: any) {
            log.error("Error to fetch data from category by id", error);
            throw new Error(error);
        }
    }
}