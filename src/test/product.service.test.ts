import { ProductService } from '../services/product.service';
import Product from '../models/product';
import { CreateProductDto } from '../dto/product/product.create.dto';
import { UpdateProductDto } from '../dto/product/product.update.dto';
import SystemLogs from '../models/system.logs';
import Category from '../models/category';
import { Op } from 'sequelize';
import { ProductCategoryType } from '../utils/enum.data';
import * as XLSX from "xlsx";
import { buffer } from 'stream/consumers';


const productService = new ProductService();
const createProduct: CreateProductDto = {
    name: 'Test Product',
    category_id: 1,
    type: 'service',
    quantity: 10,
    sku: 'test-sku',
    identification_code: 'test-identification-code',
    display_price: '10',
    selling_price: '20',
    image: 'test-image',
    status: 'drafted',
    weight: '1kg',
    description: 'Test description',
    in_stock: true,
    tags: ['tag1', 'tag2']
}

const updateProduct: UpdateProductDto = {
    id: 1,
    name: 'Test Product',
    category_id: 1,
    type: 'service',
    quantity: 10,
    sku: 'test-sku',
    identification_code: 'test-identification-code',
    display_price: '10',
    selling_price: '20',
    image: 'test-image',
    status: 'drafted',
    weight: '1kg',
    description: 'Test description',
    in_stock: true,
    tags: ['tag1', 'tag2']
}

let user = { id: 1 }

describe('ProductService', () => {
    let mockProductCreate: jest.SpyInstance;
    let mockProductFindOne: jest.SpyInstance;
    let mockProductUpdate: jest.SpyInstance;
    let mockProductDelete: jest.SpyInstance;
    let mockProductFindAll: jest.SpyInstance;
    let mockProductFindByPk: jest.SpyInstance;
    let mockProductBulkCreate: jest.SpyInstance;
    let mockSystemLogsCreate: jest.SpyInstance;
    let mockProductCount: jest.SpyInstance;

    beforeEach(() => {
        mockProductCreate = jest.spyOn(Product, 'create').mockResolvedValue(createProduct as any);
        mockProductFindOne = jest.spyOn(Product, 'findOne').mockResolvedValue(updateProduct as any);
        mockProductUpdate = jest.spyOn(Product, 'update').mockResolvedValue(updateProduct as any);
        mockProductDelete = jest.spyOn(Product, 'destroy').mockResolvedValue(1);
        mockProductFindAll = jest.spyOn(Product, 'findAll').mockResolvedValue([]);
        mockProductFindByPk = jest.spyOn(Product, 'findByPk').mockResolvedValue(updateProduct as any);
        mockSystemLogsCreate = jest.spyOn(SystemLogs, 'create').mockResolvedValue({} as any);
        mockProductCount = jest.spyOn(Product, 'count').mockResolvedValue(0);
        mockProductBulkCreate = jest.spyOn(Product, 'bulkCreate').mockResolvedValue({} as any);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });
    describe('create', () => {
        it('should create a new product', async () => {

            const result = await productService.create({ ...createProduct, user: user });
            expect(result).toEqual(createProduct);
            expect(mockProductCreate).toHaveBeenCalledWith({ ...createProduct, user: user });
        });
    });

    describe('show', () => {
        it('should find a product by primary key', async () => {
            const result = await productService.show(1);
            expect(result).toEqual(updateProduct);
            expect(mockProductFindByPk).toHaveBeenCalledWith(1, {
                include: [
                    {
                        model: Category,
                        as: 'category',
                        attributes: ['id', 'name']
                    },
                ]
            });
        });
    });
    describe('update', () => {
        it('should throw an error if product not found', async () => {
            mockProductFindByPk.mockResolvedValueOnce(null); // simulate not found
            const result = await productService.update(999, { ...updateProduct, user });
            expect(result).toBe(false);
            expect(mockProductUpdate).not.toHaveBeenCalled();

        });
        it('should update an existing product', async () => {
            const result = await productService.update(updateProduct.id, { ...updateProduct, user: user });
            expect(result).toEqual(updateProduct);
            expect(mockProductFindByPk).toHaveBeenCalledWith(1, {
                include: [
                    {
                        model: Category,
                        as: 'category',
                        attributes: ['id', 'name']
                    },
                ]
            });
        });
    });

    describe('delete', () => {
        it('should delete a product', async () => {
            const result = await productService.delete(1, { user: user });
            expect(result).toEqual(1);
            expect(mockProductDelete).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });

    describe('findAll', () => {
        it('should return all products', async () => {
            const params = {
                search: '',
                limit: 10,
                offset: 0,
                sort: 'id',
                sortOrder: 'ASC',
                filters: {}
            };
            const expectedResponse = {
                currentPage: 1,
                totalPages: 0,
                totalRecords: 0,
                filteredRecords: 0,
                hasNextPage: false,
                hasPrevPage: false,
                perPage: 10,
                products: []
            }
            const result = await productService.index(params);
            expect(result).toEqual(expectedResponse);
            expect(mockProductFindAll).toHaveBeenCalledWith({
                include: [
                    {
                        model: Category,
                        as: 'category',
                        attributes: ['id', 'name']
                    },
                ],
                limit: 10,
                offset: 0,
                order: [['createdAt', 'ASC']],
                where: {}
            });
        });
    });

    describe('productList', () => {
        it('should return an empty array when no products are found', async () => {
            const result = await productService.productList({ search: '', type: '' });
            expect(result).toEqual([]);
            expect(mockProductFindAll).toHaveBeenCalledTimes(1);
        });

        it('should return products when search query is provided', async () => {
            const searchQuery = 'test';
            const mockProducts = [{ id: 1, name: 'Test Product' }];
            mockProductFindAll.mockResolvedValue(mockProducts);
            const result = await productService.productList({ search: searchQuery, type: '' });
            expect(result).toEqual(mockProducts);
            expect(mockProductFindAll).toHaveBeenCalledTimes(1);
            expect(mockProductFindAll).toHaveBeenCalledWith({
                where: { status: 'published', in_stock: true, name: { [Op.like]: `%${searchQuery}%` } },
                attributes: ['id', 'name'],
                order: [['name', 'ASC']],
                include: [
                    {
                        model: Category,
                        as: 'category',
                        attributes: ['id', 'name', 'type'],
                        where: {},
                        required: false,
                    },
                ],
            });
        });

        it('should return products when type is provided', async () => {
            const type = ProductCategoryType.SUBSCRIPTION;
            const mockProducts = [{ id: 1, name: 'Test Product' }];
            mockProductFindAll.mockResolvedValue(mockProducts);
            const result = await productService.productList({ search: '', type });
            expect(result).toEqual(mockProducts);
            expect(mockProductFindAll).toHaveBeenCalledTimes(1);
            expect(mockProductFindAll).toHaveBeenCalledWith({
                where: { status: 'published', in_stock: true },
                attributes: ['id', 'name'],
                order: [['name', 'ASC']],
                include: [
                    {
                        model: Category,
                        as: 'category',
                        attributes: ['id', 'name', 'type'],
                        where: { type },
                        required: true,
                    },
                ],
            });
        });

        it('should throw an error when fetching products fails', async () => {
            const error = new Error('Test error');
            mockProductFindAll.mockRejectedValue(error);
            await expect(productService.productList({ search: '', type: '' })).rejects.toThrow(error);
        });
    });
    describe('import', () => {
        it('should import products from a CSV buffer', async () => {
            const user = { id: 1, email: 'R2mZG@example.com', role: 'admin' };

            const csvContent = `Category,Name,Quantity,Sku,Type,Identification Code,Display Price,Selling Price,Image,Weight,Description,Tags
1,Test Product,10,test-sku,service,test-identification-code,10,20,test-image,1kg,Test description,"tag1,tag2"
2,Another Product,5,another-sku,goods,another-identification-code,15,25,another-image,2kg,Another description,"tag3,tag4"`;

            const data = {
                buffer: Buffer.from(csvContent),
            };

            jest.spyOn(Product, 'bulkCreate').mockResolvedValue([]);

            const result = await productService.importProducts(data, user);
            expect(result).toEqual([]);
            expect(Product.bulkCreate).toHaveBeenCalledTimes(1);
        });
    });

    describe('getByCategoryId', () => {
        it('should return products by category id', async () => {
            const categoryId = 1;
            const result = await productService.getProductsByCategory(categoryId);
            expect(result).toEqual([]);
            expect(mockProductFindAll).toHaveBeenCalledTimes(1);
            expect(mockProductFindAll).toHaveBeenCalledWith({
                where: { category_id: categoryId },
            });
        });
    });

});