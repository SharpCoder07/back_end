import Customer from "../models/customer";
import { BaseRepository } from "./base/base.repository";
import * as xlsx from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';
import BillingAddress from "../models/billing.address";
import ShippingAddress from "../models/shipping.address";
import Employee from "../models/employee";
import Department from "../models/department";
import Designation from "../models/designation";
import Subscription from "../models/subscription";
import Plan from "../models/plan";
import { SubscriptionTicket } from '../models/subscription.ticket';
import User from "../models/user";
import CheckList from "../models/checklist";
import CustomerProduct from "../models/customer.product";
import Product from "../models/product";
import { ProductService } from "../services/product.service";

export interface RowData {
    company: string,
    gst_no: string,
    phone: string,
    currency: string,
    source: string,
    city: string,
    state: string,
    country: string,
    industry_type: string,
    address: string,
    zipcode: string,
}
export class CustomerRepository extends BaseRepository<Customer> {
    private productService = new ProductService();
    public async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<Customer[]> {
        try {
            return await Customer.findAll({ order: [["id", "DESC"]], include: [BillingAddress, ShippingAddress, Employee, Subscription] });
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async show(id: number): Promise<Customer | any> {
        try {
            const customer = await Customer.findByPk(id, {
                include: [
                    { model: CustomerProduct, include: [{ model: Product, as: 'product' }] },
                    BillingAddress,
                    ShippingAddress,
                    {
                        model: Employee,
                        include: [Designation, Department],
                    },
                    {
                        model: Subscription,
                        separate: true, // Forces Sequelize to fetch subscriptions in a separate query
                        order: [['createdAt', 'DESC']], // Orders subscriptions by createdAt DESC
                        include: [
                            {
                                model: Plan,
                                attributes: ['id', 'name', 'no_of_tickets'],
                            },
                            {
                                model: SubscriptionTicket,
                                as: 'subscriptionTickets',
                                attributes: [
                                    'id', 'ticket_no', 'subscription_id', 'title',
                                    'description', 'priority', 'status',
                                ],
                                include: [
                                    { model: User, as: 'assignedTo', attributes: ['id', 'name'] },
                                    { model: User, as: 'assignedBy', attributes: ['id', 'name'] },
                                    { model: User, as: 'createdBy', attributes: ['id', 'name'] },
                                    { model: CheckList, attributes: ['id', 'name'] },
                                    { model: Subscription,
                                        include: [
                                            { model: Plan, attributes: ['id', 'name', 'no_of_tickets'] },
                                        ],
                                     },
                                ],
                            },
                        ],
                    },
                ],
            });

            if (!customer) {
                return false;
            }

            return customer;

        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }


    public async create(data: any): Promise<Customer | any> {
        try {
            const userId = data.user?.id;
            const customer = await Customer.create(data, { hooks:true, individualHooks: true, userId});
            if (!customer) {
                return false;
            }
            if (data.product_id) {
                await CustomerProduct.create({ customer_id: customer.id, product_id: data.product_id, quantity: data.quantity });
            }
            return customer;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<Customer | any> {
        try {
            const customer = await Customer.findByPk(id);
            if (!customer) {
                return false;
            }
            return await Customer.update(data, { where: { id } });
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<Customer | any> {
        try {
            const customer = await Customer.findByPk(id);
            if (!customer) {
                return false;
            }
            return await Customer.destroy({ where: { id } });
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }


    public async uploadFile(filePath: any): Promise<Customer | any> {
        try {
            const absolutePath = path.resolve(filePath);
            if (!fs.existsSync(absolutePath)) {
                throw new Error(`File not found: ${absolutePath}`);
            }
            const workbook = xlsx.readFile(absolutePath);
            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];
            const rawData = xlsx.utils.sheet_to_json(sheet, { header: 1 });
            const data: RowData[] = (rawData as any[][]).slice(1).map(row => ({
                company: row[0] as string,
                gst_no: row[1] as string,
                phone: row[2] as string,
                website: row[3] as string,
                industry_type: row[4] as string,
                currency: row[5] as string,
                address: row[6] as string,
                city: row[7] as string,
                state: row[8] as string,
                country: row[9] as string,
                zipcode: row[10] as string,
                source: row[11] as string,
            }));

            await Customer.bulkCreate(data as any);
            return data;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async list(): Promise<Customer | any> {
        try {
            return await Customer.findAll({ order: [["id", "DESC"]], attributes: ["id", "company"] });
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async createProducts(data: { customer_id: number; product_id: number[]; quantity: number, proposal_no: string, purchase_date: Date, start_date: Date, expiry_date: Date, invoice_no: string, billing_cycle: string, licence_no: string }): Promise<CustomerProduct[] | any> {
        try {
            const { customer_id, product_id, quantity, proposal_no, purchase_date, start_date, expiry_date, invoice_no, billing_cycle, licence_no } = data;

            const customerProducts = product_id.map((productId) => ({
                customer_id,
                product_id: productId,
                quantity,
                proposal_no,
                purchase_date,
                start_date,
                expiry_date,
                invoice_no,
                billing_cycle,
                licence_no,
            }));

            const result = await CustomerProduct.bulkCreate(customerProducts);

            if (!result || result.length === 0) {
                throw new Error('Failed to create customer products.');
            }

            const createdProducts = await CustomerProduct.findAll({
                where: {
                    id: result.map((item) => item.id), // Get all newly created IDs
                },
                include: [
                    {
                        model: Product, // Replace with the correct model name for products
                        as: 'product', // Adjust alias if used
                    },
                ],
            });

            return createdProducts;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async showProduct(id: number): Promise<CustomerProduct | any> {
        try {
            const product = await CustomerProduct.findByPk(id, { include: [{ model: Product, as: 'product' }] });
            if (!product) {
                return false;
            }
            return product;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async updateProduct(id: number, data: any): Promise<CustomerProduct | any> {
        try {
            const product = await CustomerProduct.findByPk(id);
            if (!product) {
                return false;
            }
            await CustomerProduct.update(data, { where: { id } });
            return this.showProduct(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async listCustomerProduct(id: number): Promise<{ id: number; name: string }[] | false> {
        try {
            const result = await Customer.findByPk(id, {
                include: [
                    {
                        model: CustomerProduct,
                        include: [{ model: Product, attributes: ['id', 'name'] }],
                    },
                ],
            });
    
            if (!result) return false;
    
            return result.products.map((cp) => ({
                id: cp.product.id,
                name: cp.product.name,
            }));
        } catch (error:any) {
            throw new Error(error.message);
        }
    }
}