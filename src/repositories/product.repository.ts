import Product from "../models/product";
import { BaseRepository } from "./base/base.repository";
import { Op } from "sequelize";
import { log } from "../config/logger.config";
import Category from "../models/category";
import * as XLSX from "xlsx";
import { LIMIT, OFFSET, ProductAllowedFields, ProductCategoryType, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import { applyFilters } from "../utils/filters.helper";
import { generateSku } from "../utils/generate.sku";

export class ProductRepository extends BaseRepository<Product> {

    public async findAll(params: any): Promise<any> {
        try {
            const { search = '', limit, offset, sortBy, sortOrder, filters } = params;
            const pageLimit = parseInt(limit as string) || LIMIT;
            const pageOffset = parseInt(offset as string) || OFFSET;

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
            const totalPages = Math.ceil(filteredRecords / pageLimit);
            const currentPage = pageOffset / pageLimit + 1;
            const products = await Product.findAll({
                where: whereClause,
                order: [[sortBy || SORT_BY, sortOrder || SORT_ORDER]],
                limit: pageLimit,
                offset: pageOffset,
                include: [
                    {
                        model: Category,
                        as: 'category',
                        attributes: ['id', 'name']
                    }
                ]
            });
            return {
                products,
                totalRecords,
                filteredRecords,
                totalPages,
                currentPage,
                perPage: limit,
                hasNextPage: currentPage < totalPages,
                hasPrevPage: currentPage > 1,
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
    public async getSku(sku: string): Promise<Product | any> {
        try {
            let lowerCaseSku = sku.toLowerCase().replace(/\s+/g, '-');
            let product = await Product.findOne({ where: { sku: lowerCaseSku }, order: [['createdAt', 'DESC']] });
            if  (!product) {
                return `${lowerCaseSku}`;
            } else {
                const newSku = `${lowerCaseSku}-${product.id + 1}`;
                return newSku;
            }
        } catch (error: Error | any) {
            log.error("Error to check SKU", error);
            throw new Error(error.message);
        }
    }

    public async productList(query: any): Promise<Product[] | false> {
        try {
            const { search = '', type = '' } = query;
            const whereClause: any = {
                status: 'published',
                in_stock: true,
            };
            if (search !== '' && search !== undefined) {
                whereClause.name = { [Op.like]: `%${search}%` };
            }

            const categoryWhere: any = {};
            if (type === ProductCategoryType.SUBSCRIPTION) {
                categoryWhere.type = type;
            }

            const products = await Product.findAll({
                where: whereClause,
                attributes: ['id', 'name'],
                order: [['name', 'ASC']],
                include: [
                    {
                        model: Category,
                        as: 'category',
                        attributes: ['id', 'name', 'type'],
                        where: categoryWhere,
                        required: type === ProductCategoryType.SUBSCRIPTION ? true : false,
                    },
                ],
            });

            return products;
        } catch (error: any) {
            log.error('Error in fetching products:', error);
            throw new Error(error.message);
        }
    }


    public async importProducts(data: any): Promise<Product | any> {
        try {
            const workbook = XLSX.read(data.buffer, { type: "buffer" });
            const sheetName = workbook.SheetNames[0];
            const sheetData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
            const products = await Promise.all(sheetData.map(async (product: any, index: number) => {
                // console.log('product', product);
                return {
                    category_id: product["Category"] || null,
                    name: product["Name"]?.trim() || product["Item Name"]?.trim() || "Unknown",
                    quantity: product["Quantity"] || 1,
                    sku: product["Sku"] || await generateSku(product["Name"]?.trim() || product["Item Name"]?.trim()),
                    type: product["Type"] || product['Product Type'] || 'goods',
                    identification_code: product["Identification Code"] ?? product['HSN/SAC'],
                    display_price: product["Display Price"] ?? product['Purchase Rate'],
                    selling_price: product["Selling Price"] ?? product['Rate'],
                    image: product["Image"] || [],
                    weight: product["Weight"] || 0,
                    description: product['Description'] || '',
                    tags: product.Tags || [],
                    in_stock: true,
                    status: 'published'
                };
            }));
            const product = await Product.bulkCreate(products, {
                ignoreDuplicates: true,
                updateOnDuplicate: ['name'],
            });

            return product;
        } catch (error: Error | any) {
            log.error("Error to import products", error);
            throw new Error(error);
        }
    }

    public async bulkUpdate(data: any): Promise<Product[] | any> {
        try {
            const { product_ids, ...updateFields } = data; 
            const products = await Product.findAll({
                where: { id: data.product_ids },
                include: [{ model: Category }]
            });

            if (!products || products.length === 0) {
                return false;
            }

            const updatedProducts = await Promise.all(
                products.map(async (product) => {
                    await product.update(updateFields);
                    return product.reload();
                })
            );

            return updatedProducts;
        } catch (error: Error | any) {
            log.error("Error in bulk update products", error);
            throw new Error(error.message);
        }
    }
}