import CustomerProduct from '../models/customer.product';
import { CustomerProductAllowedFields, LIMIT, OFFSET, SORT_BY, SORT_ORDER } from '../utils/enum.data';
import { Op, where } from 'sequelize';
import { applyFilters } from '../utils/filters.helper';
import Customer from '../models/customer';
import Product from '../models/product';
import { log } from '../config/logger.config';
import Category from '../models/category';
import { CustomerRepository } from './customer.repository';
import { Sequelize } from 'sequelize-typescript';

export class CustomerProductRepository {
    private customerRepository: CustomerRepository;
    constructor() {
        this.customerRepository = new CustomerRepository();
    }

    public getAll = async (params: any): Promise<CustomerProduct[] | any> => {
        const { search, limit, offset, sortBy = SORT_BY, sortOrder = SORT_ORDER, filters, products } = params;
        // Safer parsing of limit/offset
        const pageLimit = Number(limit) > 0 ? Number(limit) : LIMIT;
        const pageOffset = Number(offset) >= 0 ? Number(offset) : OFFSET;

        try {
            const whereClause: any = search
                ? {
                    [Op.or]: [
                        { quantity: { [Op.like]: `%${search}%` } },
                        { product_type: { [Op.like]: `%${search}%` } },
                        { invoice_no: { [Op.like]: `%${search}%` } },
                         Sequelize.literal(`DATE_FORMAT(CustomerProduct.start_date, '%Y-%m-%d-%H:%i') LIKE '%${search}%'`),
                        Sequelize.literal(`DATE_FORMAT(CustomerProduct.expiry_date, '%Y-%m-%d-%H:%i') LIKE '%${search}%'`),
                        { status: { [Op.like]: `%${search}%` } },
                        { '$product.name$': { [Op.like]: `%${search}%` } },
                        { '$product.type$': { [Op.like]: `%${search}%` } },
                        { '$customer.company$': { [Op.like]: `%${search}%` } },
                    ]
                }
                : {};
            const today = new Date();
            whereClause.parent_id = null;
            if (products === 'active') {
                whereClause.expiry_date = { [Op.gt]: today }; // Expiry date is in the future
                whereClause.start_date = { [Op.lte]: today }; // Start date is in the past or today
            } else if (products === 'expired') {
                whereClause.expiry_date = { [Op.lte]: today }; // Expiry date is in the past or today
            } else if (products === 'incoming') {
                whereClause.start_date = { [Op.gt]: today }; // Start date is in the future
            }

            if (filters) {
                applyFilters(filters, whereClause, CustomerProductAllowedFields);
            }

            if (filters?.start_date && filters?.expiry_date) {
                const start = new Date(filters.start_date);
                const end = new Date(filters.expiry_date);

                whereClause.createdAt = {
                    [Op.between]: [start, end]
                };
            }
            const totalRecords = await CustomerProduct.count();

            const includeClause = [
                {
                    model: Customer,
                    as: 'customer',
                    attributes: ['id', 'company'],
                    required: products === 'active' ? false : true // INNER JOIN
                },
                {
                    model: Product,
                    as: 'product',
                    attributes: ['id', 'name', 'type', 'identification_code'],
                    required: products === 'active' ? true : false, // INNER JOIN
                    include: [
                        {
                            model: Category,
                            as: 'category',
                            attributes: ['id', 'name', 'type'],
                            where: {
                                status: 'active',
                                type: 'subscription',
                            },
                            required: products === 'active' ? true : false, // INNER JOIN
                        }
                    ]
                },
                {
                    model: CustomerProduct,
                    as: 'children',
                    attributes: ['id', 'start_date', 'expiry_date', 'product_id', 'quantity', 'invoice_no', 'product_type', 'description', 'parent_id'],
                },
                {
                    model: CustomerProduct,
                    as: 'renewals',
                    attributes: ['id', 'start_date', 'expiry_date', 'product_id', 'quantity', 'invoice_no', 'product_type', 'description', 'parent_id'],
                },
            ]

            const filteredRecords = await CustomerProduct.count({
                where: whereClause,
                include: includeClause,
                distinct: true,
            });
            const currentPage = Math.floor(pageOffset / pageLimit) + 1;
            const totalPages = Math.ceil(filteredRecords / pageLimit);
            const daysToGoCalculation = `
                        CASE
                            WHEN \`CustomerProduct\`.\`expiry_date\` IS NOT NULL
                            THEN DATEDIFF(\`CustomerProduct\`.\`expiry_date\`, CURDATE())
                            ELSE NULL
                        END
                    `;
            const customerProducts = await CustomerProduct.findAll({
                where: whereClause,
                attributes: {
                    include: [
                        [Sequelize.literal(daysToGoCalculation), 'days_to_go']
                    ]
                },
                subQuery: false,
                order: [
                    [Sequelize.literal(daysToGoCalculation), 'ASC']
                ],
                limit: pageLimit,
                offset: pageOffset,
                include: includeClause,
            });
            // Add safe flag to each record
            const enrichedProducts = customerProducts.map(cp => {
            const json = cp.toJSON();
            return {
                ...json,
                can_be_renewed: !json.renewals || json.renewals.length === 0,
            };
            });

            return { totalRecords, filteredRecords, currentPage, totalPages, customerProducts: enrichedProducts };
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
    public delete = async (id: string): Promise<CustomerProduct | any> => {
        try {
            const result = await CustomerProduct.destroy({
                where: {
                    id: id
                }
            });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: any) {
            console.log(error);
            log.error("Error in CustomerProductRepository delete method", error);
            throw new Error(error.message);
        }
    }

    public changeStage = async (id: number, field: string, data: any) => {
        try {
            const updateData = { [field]: data[field] };
            const result = await CustomerProduct.findByPk(id)
            if (!result) {
                return false;
            }
            updateData.reason = data?.reason || '';
            await CustomerProduct.update(updateData, { where: { id } });
            return await this.customerRepository.showProduct(id, false);
        } catch (error: any) {
            console.log(error);
            log.error("Error in CustomerProductRepository changeStage method", error);
            throw new Error(error.message);
        }
    }
}