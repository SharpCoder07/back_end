import CustomerProduct from '../models/customer.product';
import { CustomerProductAllowedFields, LIMIT, OFFSET, SORT_BY, SORT_ORDER } from '../utils/enum.data';
import { Op, where } from 'sequelize';
import { applyFilters } from '../utils/filters.helper';
import Customer from '../models/customer';
import Product from '../models/product';

export class CustomerProductRepository {
    public getAll = async (params: any): Promise<CustomerProduct[] | any> => {
        const { search, limit, offset, sortBy = SORT_BY, sortOrder = SORT_ORDER, filters, products } = params;
        const pageLimit = parseInt(limit) || LIMIT;
        const pageOffset = parseInt(offset) || OFFSET;
        try {
            const whereClause: any = search
                ? {
                    [Op.or]: [
                        { quantity: { [Op.like]: `%${search}%` } },
                        { product_type: { [Op.like]: `%${search}%` } },
                        { start_date: { [Op.like]: `%${search}%` } },
                        { expiry_date: { [Op.like]: `%${search}%` } },
                        { invoice_no: { [Op.like]: `%${search}%` } },
                        { status: { [Op.like]: `%${search}%` } },
                        { '$product.name$': { [Op.like]: `%${search}%` } },
                        { '$product.type$': { [Op.like]: `%${search}%` } },
                        { '$customer.company$': { [Op.like]: `%${search}%` } },
                    ]
                }
                : {};
            const today = new Date();

            if (products === 'active') {
                whereClause.expiry_date = { [Op.gt]: today }; // Expiry date is in the future
            } else if (products === 'expired') {
                whereClause.expiry_date = { [Op.lte]: today }; // Expiry date is in the past or today
            }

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
            const currentPage = Math.floor(pageOffset / pageLimit) + 1;
            const totalPages = Math.ceil(filteredRecords / pageLimit);
            const customerProducts = await CustomerProduct.findAll({
                where: whereClause,
                order: [[sortBy, sortOrder]],
                limit: pageLimit,
                offset: pageOffset,
                include: includeClause,
            });

            return { customerProducts, totalRecords, filteredRecords, currentPage, totalPages };
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
}