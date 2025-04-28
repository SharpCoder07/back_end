import { log } from '../config/logger.config';
import { Op } from 'sequelize';
import User from '../models/user';
import Product from '../models/product';
import Customer from '../models/customer';
import CheckList from '../models/checklist';
import CustomerProduct from '../models/customer.product';
import { ProductTicket } from '../models/product.ticket';

export class BaseService {
    constructor() { }

    static getListByField = async (model: any, searchTerm: string, nameField: string = 'name'): Promise<any> => {
        try {
            let whereClause: any = {};
            if (nameField === 'assigned_to' || nameField === 'created_by' || nameField === 'assigned_by') {
                model = User;
                nameField = 'name';
                whereClause['status'] = 'active';
            }
            if (nameField === 'product_id') {
                model = Product;
                nameField = 'name';
                whereClause['status'] = 'published';
            }
            if (nameField === 'customer_id') {
                model = Customer;
                nameField = 'company';
            }
            if (nameField === 'checklist_id') {
                model = CheckList;
                nameField = 'name';
            }
            if (nameField === 'customer_product_id') {
                const tickets = await ProductTicket.findAll({ attributes: ['customer_product_id'], raw: true });
                const customerProducts = await CustomerProduct.findAll({
                    attributes: ['product_id'],
                    where: { id: tickets.map(t => t.customer_product_id) },
                    raw: true,
                });
                const products = await Product.findAll({
                    attributes: ['id', 'name'],
                    where: {
                        id: customerProducts.map(cp => cp.product_id),
                        name: { [Op.like]: `%${searchTerm}%` }
                    },
                    raw: true,
                });
                return products;
            }
            const results = await model.findAll({
                where: {
                    [nameField]: {
                        [Op.like]: `%${searchTerm}%`
                    }
                },
                attributes: ['id', nameField],
            });

            return results;
        }
        catch (error: Error | any) {
            log.error("Error in fetching records", error);
            throw new Error(error.message || "Error in fetching records");
        }
    }
}