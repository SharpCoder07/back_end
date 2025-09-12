import { log } from '../config/logger.config';
import { Includeable, Op } from 'sequelize';
import User from '../models/user';
import Product from '../models/product';
import Customer from '../models/customer';
import CheckList from '../models/checklist';
import CustomerProduct from '../models/customer.product';
import Group from '../models/group';
import Category from '../models/category';
import { SubscriptionTicket } from '../models/subscription.ticket';
import Subscription from '../models/subscription';
import { Sequelize } from 'sequelize-typescript';
import CustomCategory from '../models/custom.category';
import { Tags } from '../models/tags';
import { EntityTags } from '../models/entity.tag';
import { Lead } from '../models/lead';
import { Profiling } from '../models/profiling';

export class BaseService {
    constructor() { }

    static getListByField = async (model: any, searchTerm: string, fieldName: string = 'name', id: number = 0): Promise<any> => {
        try {
            let whereClause: any = {};
            let includeOptions: Includeable[] = [];

            // Merge customer_id safely
            if (id && model === SubscriptionTicket) {
                includeOptions.push({
                    model: Subscription,
                    where: {
                        customer_id: id
                    }
                })
            } else if (id) {
                whereClause.customer_id = id;

            }

            if (model === Customer && fieldName === 'product_id') {
                return await this.getCustomerProductsBySearch(searchTerm);
            }

            if (fieldName === 'tags') {
                let entityType = '';

                switch (model) {
                    case Customer:
                        entityType = 'customer';
                        break;
                    case Lead:
                        entityType = 'lead';
                        break;
                    case Profiling:
                        entityType = 'profiling';
                        break;
                }

                if (entityType) {
                    return await this.getTagsBySearch(searchTerm, entityType);
                }
            }

            // Map field to proper model/column
            switch (fieldName) {
                case 'assigned_to':
                case 'created_by':
                case 'assigned_by':
                    model = User;
                    fieldName = 'name';
                    whereClause.status = 'active';
                    break;
                case 'cust_cat_id':
                    model = CustomCategory;
                    fieldName = 'name';
                    whereClause.type = 'customer';
                    break;
                case 'product_id':
                    model = Product;
                    fieldName = 'name';
                    whereClause.status = 'published';
                    break;
                case 'customer_id':
                    model = Customer;
                    fieldName = 'company';
                    break;
                case 'checklist_id':
                    model = CheckList;
                    fieldName = 'name';
                    break;
                case 'group_id':
                    model = Group;
                    fieldName = 'name';
                    break;
                case 'category_id':
                    model = Category;
                    fieldName = 'name';
                    break;
                case 'customer_product_id':
                    const customerProducts = await CustomerProduct.findAll({
                        attributes: ['id'],
                        include: [{
                            model: Product,
                            as: 'product',
                            attributes: ['id', 'name'],
                            where: {
                                name: { [Op.like]: `%${searchTerm}%` }
                            },
                            required: true,
                        }],
                        where: {
                            status: 'active',
                            ...(id ? { customer_id: id } : {}),
                        },
                    });

                    return customerProducts.map((cp: any) => ({
                        id: cp?.id,
                        name: cp?.product?.name || 'Unknown',
                    }));
                case 'unassigned':
                    model = Customer;
                    fieldName = 'company';
                    whereClause.status = 'active';
                    whereClause.assigned_to = null;
                    break;
            }

            const results = await model.findAll({
                where: {
                    ...whereClause,
                    [fieldName]: {
                        [Op.like]: `%${searchTerm}%`,
                    },
                },
                attributes: [
                    [Sequelize.fn('MIN', Sequelize.col('id')), 'id'],
                    fieldName
                ],
                group: [fieldName],
                raw: true,
                ...(includeOptions.length > 0 ? { include: includeOptions } : {}),
                logging: true
            });
            console.log("Filter Result is ", results);
            return results;
        } catch (error: any) {
            log.error("Error in fetching records", error);
            throw new Error(error.message || "Error in fetching records");
        }
    };

    private static getCustomerProductsBySearch = async (searchTerm: string) => {
        const matchedProducts = await Product.findAll({
            where: {
                name: { [Op.like]: `%${searchTerm}%` },
            },
            attributes: ['id', 'name'],
            raw: true,
        });

        const productIds = matchedProducts.map(p => p.id);
        if (productIds.length === 0) return [];

        const where: any = {
            product_id: { [Op.in]: productIds },
            status: 'active',
        };

        const customerProducts = await CustomerProduct.findAll({
            where,
            include: [
                {
                    model: Product,
                    as: 'product',
                    attributes: ['name'],
                }
            ],
            attributes: [[Sequelize.fn('DISTINCT', Sequelize.col('product_id')), 'id']],
            raw: true,
        });

        return customerProducts.map((cp: any) => ({
            id: cp.id,
            name: cp['product.name'] || 'Unknown',
        }));
    }

    private static getTagsBySearch = async (searchTerm: string, entityType: string) => {
        const matchedTags = await Tags.findAll({
            where: {
                name: { [Op.like]: `%${searchTerm}%` },
            },
            attributes: ['id', 'name'],
            raw: true,
        });

        const tagIds = matchedTags.map(p => p.id);
        if (tagIds.length === 0) return [];

        const where: any = {
            entity_type: entityType,
            tag_id: { [Op.in]: tagIds },
        };

        const entityTags = await EntityTags.findAll({
            where,
            include: [
                {
                    model: Tags,
                    as: 'tags',
                    attributes: ['name'],
                }
            ],
            attributes: [[Sequelize.fn('DISTINCT', Sequelize.col('tag_id')), 'id']],
            raw: true,
        });

        return entityTags.map((et: any) => ({
            id: et.id,
            name: et['tags.name'] || 'Unknown',
        }));
    };
}