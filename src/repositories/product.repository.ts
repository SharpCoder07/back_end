import Product from "../models/product";
import { BaseRepository } from "./base/base.repository";
import { Op } from "sequelize";
import { log } from "../config/logger.config";
import Category from "../models/category";

export class ProductRepository extends BaseRepository<Product> {

    public async table(search: string, limit: number, offset: number, sortBy: string, sortOrder: string): Promise<any> {
        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'DESC']];
            const whereClause = search
                ? {
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                        { description: { [Op.like]: `%${search}%` } },
                        { label: { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};
            const totalRecords = await Product.count();
            const filteredRecords = await Product.count({ where: whereClause });
            const products = await Product.findAll({
                where: whereClause,
                order,
                limit,
                offset,
                include: [
                    {
                        model: Category,
                        as: 'category',
                        attributes: ['id', 'name']
                    }
                ]
            });
            return {
                data: products,
                meta: {
                    totalRecords,
                    filteredRecords,
                    limit,
                    offset,
                },
            };
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async show(id: number):Promise<Product | any> {
        try {
            const product = await Product.findByPk(id, { 
                include: [
                    {
                        model: Category,
                        as: 'category',
                        attributes: ['id', 'name']
                    }
                ] 
            });
            if(!product) {
                return false;
            }
           return product;
        } catch (error: Error | any) {
            log.error("Error to fetch data from product by id", error);
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<Product | any> {
        try {
           const product = await Product.create(data);
           if(!product) {
               return false;
           }
           return product;
        } catch (error: Error | any) {
            log.error("Error to create product", error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<Product | any> {
        try {
           const product = await Product.findByPk(id);
           if(!product) {
               return false;
           }
           return await Product.update(data, { where: { id } });
        } catch (error: Error | any) {
            log.error("Error to update product", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<Product | any> {
        try {
           const product = await Product.findByPk(id);
           if(!product) {
               return false;
           }
           return await Product.destroy({ where: { id } });
        } catch (error: Error | any) {
            log.error("Error to delete product", error);
            throw new Error(error.message);
        }
    }
    public async getProductsByCategory(id: number): Promise<Product[] | any> {
        try {
            return await Product.findAll({ where: { category_id: id } });
        } catch (error: Error | any) {
            log.error("Error to get products by category", error);
            throw new Error(error.message);
        }
    }
    public async findByName(name: string): Promise<Product | any> {
        try {
            const product = await Product.findOne({ where: { name },
                attributes: { include : ['id', 'name'] }
            });
            if(!product) {
                return false;
            }
            return product;
        } catch (error: Error | any) {
            log.error("Error to find product by name", error);
            throw new Error(error.message);
        }
    }
    public async uploadFile(filePath: string, data: any): Promise<Product | any> {
        try {
            const product = await Product.findByPk(data.id);
            if(!product) {
                return false;
            }
            return await Product.update({ image: filePath }, { where: { id: data.id } });
        } catch (error: Error | any) {
            log.error("Error to upload file", error);
            throw new Error(error.message);
        }
    }

    public async checkSku(sku: string): Promise<string> {
        try {
            let product = await Product.findOne({ where: { sku } });
            let lowerCaseSku = sku.toLowerCase().replace(/\s+/g, '-');
            if (!product) {
                const latestRecord = await Product.findOne({
                    order: [['id', 'DESC']],
                });
                const newSku = `${lowerCaseSku}`;
                return newSku;
            } else {
                const newSku = `${lowerCaseSku}-${product.id}`;
                return newSku;
            }
        } catch (error: Error | any) {
            log.error("Error to check SKU", error);
            throw new Error(error.message);
        }
    }
    public async productList(): Promise<Product | any> {
        try {
            const products = await Product.findAll({ attributes: ['id', 'name'], where: { status: 'published' } });
            if (!products) {
                return false;
            }
            return products;
        } catch (error: Error | any) {
            log.error("Error fetching products:", error);
            throw new Error(error.message);
        }
    }
}