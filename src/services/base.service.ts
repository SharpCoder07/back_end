import { log } from '../config/logger.config';
import { Op } from 'sequelize';
import User from '../models/user';
import Product from '../models/product';
import Customer from '../models/customer';
import CheckList from '../models/checklist';
import CustomerProduct from '../models/customer.product';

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
            // if (nameField === 'customer_product_id') {
            //     const products = await Product.findAll({
            //         attributes: ['id', 'name'],
            //         where: {
            //             name: { [Op.like]: `%${searchTerm}%` }
            //         },
            //         raw: true,
            //     });
            //     const customerProducts = await CustomerProduct.findAll({
            //         attributes: ['id', 'product_id'],
            //         where: {
            //             product_id: products.map((product: any) => product.id),
            //             status: 'active',
            //         },
            //         raw: true,
            //     });
            //     return customerProducts.map((customerProduct: any) => {
            //         return { id: customerProduct.id, name: products.find((product: any) => product.id === customerProduct.product_id)?.name };
            //     });

            // }
            if (nameField === 'customer_product_id') {
                const customerProducts = await CustomerProduct.findAll({
                    attributes: ['id'],
                    include: [{
                        model: Product,
                        attributes: ['id', 'name'],
                        where: {
                            name: { [Op.like]: `%${searchTerm}%` }
                        },
                        required: true, // ensures INNER JOIN
                    }],
                    where: {
                        status: 'active',
                    },
                    raw: false,
                });

                return customerProducts.map((customerProduct: any) => {
                    return {
                        id: customerProduct.id,
                        name: customerProduct.Product.name
                    };
                });
            }

            if (nameField === 'unassigned') {
                nameField = 'company';
                whereClause['status'] = 'active';
                whereClause['assigned_to'] = null;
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