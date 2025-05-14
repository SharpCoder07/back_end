import CustomerProduct from '../models/customer.product';
import { CustomerProductAllowedFields, LIMIT, OFFSET, SORT_BY, SORT_ORDER } from '../utils/enum.data';
import { Op } from 'sequelize';
import { applyFilters } from '../utils/filters.helper';
import Customer from '../models/customer';
import Product from '../models/product';

export class CustomerProductService {
    public async getAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        try {
            const whereClause: any = search
                ? {
                    [Op.or]: [
                        { quantity: { [Op.like]: `%${search}%` } },
                        { type: { [Op.like]: `%${search}%` } },
                        { product_type: { [Op.like]: `%${search}%` } },
                        { start_date: { [Op.like]: `%${search}%` } },
                        { expiry_date: { [Op.like]: `%${search}%` } },
                        { invoice_no: { [Op.like]: `%${search}%` } },
                        { status: { [Op.like]: `%${search}%` } },
                        { '$product.name$': { [Op.like]: `%${search}%` } },
                        { '$customer.company$': { [Op.like]: `%${search}%` } },
                    ]
                }
                : {};
            if (filters) {
                applyFilters(filters, whereClause, CustomerProductAllowedFields);
            }
            const totalRecords = await CustomerProduct.count();

            const includeClause = [
                { 
                    model: Customer,
                    as: 'customer',
                    attributes: ['id', 'company']
                },
                { 
                    model: Product,
                    as: 'product',
                    attributes: ['id', 'name', 'type', 'identification_code']
                },
            ]

            const filteredRecords = await CustomerProduct.count({
                where: whereClause,
                include: includeClause,
                distinct: true,
            });
            const perPage = limit || LIMIT;
            const currentPage = Math.floor((offset || OFFSET) / perPage) + 1;
            const totalPages = Math.ceil(filteredRecords / perPage);
            const customerProducts = await CustomerProduct.findAll({
                where: whereClause,
                order: [[sortBy || SORT_BY, sortOrder || SORT_ORDER]],
                limit: perPage,
                offset: offset || OFFSET,
                include: includeClause,
            });

            return { customerProducts, totalRecords, filteredRecords, perPage, currentPage, totalPages };
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
}