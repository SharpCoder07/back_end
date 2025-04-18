import Product from "../models/product";
import { BaseRepository } from "./base/base.repository";
import { Op } from "sequelize";
import { log } from "../config/logger.config";
import Category from "../models/category";
import * as XLSX from "xlsx";
import { LIMIT, OFFSET, ProductAllowedFields, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import { applyFilters } from "../utils/filters.helper";

export class ProductRepository extends BaseRepository<Product> {

    public async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, checkSku: string, filters: any): Promise<any> {
        try {
            if (checkSku && checkSku !== 'null' && checkSku !== 'undefined') {
                return await this.checkSku(checkSku);
            }
            const whereClause = search
                ? {
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                        { description: { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};
            if (filters) {
                applyFilters(filters, whereClause, ProductAllowedFields);
            }
            const totalRecords = await Product.count();
            const filteredRecords = await Product.count({ where: whereClause });
            const totalPages = Math.ceil(filteredRecords / limit);
            const currentPage = offset / limit + 1;
            const products = await Product.findAll({
                where: whereClause,
                order: [[sortBy || SORT_BY, sortOrder || SORT_ORDER]],
                limit: limit || LIMIT,
                offset: offset || OFFSET,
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
                    totalPages,
                    currentPage,
                    perPage: limit,
                    hasNextPage: currentPage < totalPages,
                    hasPrevPage: currentPage > 1,

                },
            };
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async show(id: number): Promise<Product | any> {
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
            if (!product) {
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
            if (!product) {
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
            if (!product) {
                return false;
            }
            await Product.update(data, { where: { id } });
            return this.show(id);
        } catch (error: Error | any) {
            log.error("Error to update product", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<Product | any> {
        try {
            const product = await Product.findByPk(id);
            if (!product) {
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
            const product = await Product.findOne({
                where: { name },
                attributes: { include: ['id', 'name'] }
            });
            if (!product) {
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
            if (!product) {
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
            log.error("Error in fetching products:", error);
            throw new Error(error.message);
        }
    }
    public async importProducts(data: any): Promise<Product | any> {
        try {
            const workbook = XLSX.read(data.buffer, { type: "buffer" });
            const sheetName = workbook.SheetNames[0];
            const sheetData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
            const products = await Promise.all(sheetData.map(async (product: any, index: number) => {
                if (!product.Category || !product.Sku || !product["Display Price"] || !product["Selling Price"]) {
                    throw new Error(`Missing required fields in row: ${JSON.stringify(product)} at index: ${index}`);
                }
                const category = await Category.findOne({ where: { name: product.Category, status: 'active' }, attributes: ['id'] });
                const existingProduct = await Product.findOne({ where: { sku: product.Sku } });

                if (existingProduct) {
                    console.log(`Skipping duplicate SKU: ${product.Sku}`);
                    return null;
                }
                return {
                    category_id: category ? category.id : null,
                    name: product.Name,
                    quantity: product.Quantity || 0,
                    sku: product.Sku,
                    type: product.Type || 'default',
                    identification_type: product["Identification Type"],
                    display_price: product["Display Price"],
                    selling_price: product["Selling Price"],
                    image: product.Image || [],
                    weight: product.Weight || 0,
                    description: product.Description || '',
                    tags: product.Tags || [],
                    in_stock: product["In Stock"] === "Yes" || product["In Stock"] === true,
                };
            }));

            const filteredProducts = products.filter((product) => product !== null);
            const product = await Product.bulkCreate(filteredProducts);
            if (!product) {
                return false;
            }
            return product;
        } catch (error: Error | any) {
            log.error("Error to import products", error);
            throw new Error(error.message);
        }
    }
}