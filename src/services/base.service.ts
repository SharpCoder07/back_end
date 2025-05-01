import { log } from '../config/logger.config';
import { Op } from 'sequelize';
import User from '../models/user';
import Product from '../models/product';
import Customer from '../models/customer';
import CheckList from '../models/checklist';
import CustomerProduct from '../models/customer.product';
import Group from '../models/group';
import Category from '../models/category';

export class BaseService {
    constructor() { }

    static getListByField = async (model: any, searchTerm: string, fieldName: string = 'name'): Promise<any> => {
        try {
            let whereClause: any = {};
            if (fieldName === 'assigned_to' || fieldName === 'created_by' || fieldName === 'assigned_by') {
                model = User;
                fieldName = 'name';
                whereClause['status'] = 'active';
            }
            if (fieldName === 'product_id') {
                model = Product;
                fieldName = 'name';
                whereClause['status'] = 'published';
            }
            if (fieldName === 'customer_id') {
                model = Customer;
                fieldName = 'company';
            }
            if (fieldName === 'checklist_id') {
                model = CheckList;
                fieldName = 'name';
            }
            if (fieldName === 'group_id') {
                model = Group;
                fieldName = 'name';
            }
            if (fieldName === 'category_id') {
                model = Category;
                fieldName = 'name';
            }
            // if (fieldName === 'customer_product_id') {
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
            if (fieldName === 'customer_product_id') {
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

            if (fieldName === 'unassigned') {
                fieldName = 'company';
                whereClause['status'] = 'active';
                whereClause['assigned_to'] = null;
            }
            const results = await model.findAll({
                where: {
                    [fieldName]: {
                        [Op.like]: `%${searchTerm}%`
                    }
                },
                attributes: ['id', fieldName],
            });

            return results;
        }
        catch (error: Error | any) {
            log.error("Error in fetching records", error);
            throw new Error(error.message || "Error in fetching records");
        }
    }
}