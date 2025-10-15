import { Op } from 'sequelize';
import { Sequelize } from "sequelize-typescript";
import * as xlsx from 'xlsx';
import database from "../config/database";
import { log } from '../config/logger.config';
import { sendEmail } from "../email/send.email";
import BillingAddress from "../models/billing.address";
import Category from "../models/category";
import CheckList from "../models/checklist";
import CustomCategory from "../models/custom.category";
import Customer from "../models/customer";
import CustomerProduct from "../models/customer.product";
import Department from "../models/department";
import Designation from "../models/designation";
import Employee from "../models/employee";
import { EntityTags } from "../models/entity.tag";
import FieldVisit from "../models/field.visit";
import Plan from "../models/plan";
import Product from "../models/product";
import ShippingAddress from "../models/shipping.address";
import Subscription from "../models/subscription";
import { SubscriptionTicket } from '../models/subscription.ticket';
import { Tags } from "../models/tags";
import User from "../models/user";
import { PlansService } from "../services/plans.service";
import { CustomerAllowedFields, CustomerExtraFiterFields, LIMIT, OFFSET, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import { applyDateRangeFilter, applyFilters } from "../utils/filters.helper";
import { BaseRepository } from "./base/base.repository";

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
    private plansService: PlansService = new PlansService();
    public async findAll(params: any): Promise<any> {
        const { search, filters = {}, limit, offset, sortBy, sortOrder, groupBy, order } = params;
        const pageLimit = parseInt(limit) || LIMIT;
        const pageOffset = parseInt(offset) || OFFSET;

        try {
            // --- Build base WHERE clause for Customer ---
            const whereClause: any = {};
            if (search) {
                whereClause[Op.or] = [
                    { company: { [Op.like]: `%${search}%` } },
                    { company_type: { [Op.like]: `%${search}%` } },
                    { gst_no: { [Op.like]: `%${search}%` } },
                    { phone: { [Op.like]: `%${search}%` } },
                    { official_email: { [Op.like]: `%${search}%` } },
                    { website: { [Op.like]: `%${search}%` } },
                    { currency: { [Op.like]: `%${search}%` } },
                    { address: { [Op.like]: `%${search}%` } },
                    { city: { [Op.like]: `%${search}%` } },
                    { state: { [Op.like]: `%${search}%` } },
                    { zipcode: { [Op.like]: `%${search}%` } },
                    { country: { [Op.like]: `%${search}%` } },
                    { specify_other: { [Op.like]: `%${search}%` } },
                    { industry_type: { [Op.like]: `%${search}%` } },
                    { employee_count: { [Op.like]: `%${search}%` } },
                    { is_admin_company: { [Op.like]: `%${search}%` } },
                ];
            }

            if (filters.start_date && filters.end_date) {
                whereClause['createdAt'] = {
                    [Op.between]: [filters.start_date, filters.end_date]
                };
            }

            if (filters) {
                applyFilters(filters, whereClause, CustomerAllowedFields, CustomerExtraFiterFields);
            }

            if (filters.start_date && filters.end_date) {
                applyDateRangeFilter(filters, 'start_date', 'end_date', 'createdAt', whereClause);
            }

            // --- Prepare includes ---
            const includeClause: any = [
                { model: BillingAddress, required: false, separate: true },
                { model: ShippingAddress, required: false, separate: true },
                { model: Subscription, required: false, separate: true },
                { model: User, as: 'createdBy', attributes: ['id', 'name'], required: !!search },
                { model: Employee, as: 'employees', attributes: ['id', 'email', 'phone'], required: false, separate: true },
                { model: CustomCategory, as: 'customCategory', attributes: ['id', 'name'], required: false },
            ];
            const now = new Date();
            // --- Include products with filters ---
            const productInclude = this.buildProductIncludeOrder(order, now, filters, whereClause);
            includeClause.push(productInclude);

            // --- Include tags with filters ---
            const entityTagsInclude = {
                model: EntityTags,
                as: 'entityTags',
                attributes: ['id'],
                required: !!filters.tags, // only filter if tags are provided
                separate: !filters.tags,
                include: [
                    {
                        model: Tags,
                        as: 'tags',
                        attributes: ['id', 'name'],
                        required: !!filters.tags,
                        where: filters.tags
                            ? {
                                id: {
                                    [Op.in]: Array.isArray(filters.tags)
                                        ? filters.tags
                                        : filters.tags.split(',').map((id: string) => id.trim())
                                }
                            }
                            : undefined
                    }
                ]
            };

            if (filters['tags']) {
                entityTagsInclude.required = true;
                const tagIds = Array.isArray(filters['tags']) ? filters['tags'] : filters['tags'].split(',').map((id: string) => id.trim());
                whereClause['$entityTags.tags.id$'] = { [Op.in]: tagIds };
            }

            includeClause.push(entityTagsInclude);

            // --- Counts ---
            const totalRecords = await Customer.count();
            const filteredRecords = await Customer.count({
                include: includeClause,
                where: whereClause,
                distinct: true
            });

            // --- Pagination ---
            const currentPage = Math.floor(pageOffset / pageLimit) + 1;
            const totalPages = Math.ceil(filteredRecords / pageLimit);

            // --- Fetch customers ---
            const customers = await Customer.findAll({
                include: includeClause,
                where: whereClause,
                order: [[sortBy || SORT_BY, sortOrder || SORT_ORDER]],
                limit: pageLimit,
                offset: pageOffset,
                subQuery: !filters.tags,
            });

            return {
                totalRecords,
                filteredRecords,
                totalPages,
                currentPage,
                perPage: pageLimit,
                hasNextPage: currentPage < totalPages,
                hasPrevPage: currentPage > 1,
                customers: groupBy === 'status' ? await this.groupByStatus(customers) : customers
            };

        } catch (error: any) {
            log.error("Error in CustomerRepository findAll method", error);
            throw new Error(error.message);
        }
    }

    private buildProductIncludeOrder(order: string, now: Date, filters: any, whereClause: any): any {
        const productInclude: any = {
            model: CustomerProduct,
            as: 'products',
            attributes: ['id', 'product_id', 'start_date', 'expiry_date'],
            required: false,
        };

        productInclude.where = {};
        if (filters.product_id) {
            // whereClause['$products.product_id$'] = filters['product_id'];
            productInclude.where = { product_id: filters['product_id'] };
            productInclude.required = true;
        }

        if (order && !filters['product_id']) {
            switch (order) {
                case 'all':
                    productInclude.required = false;
                    productInclude.separate = true; // keep separate for pagination
                    break;

                case 'subscription':
                    productInclude.required = true;
                    productInclude.separate = false;
                    productInclude.where = {
                        start_date: { [Op.lte]: now },
                        expiry_date: { [Op.gt]: now }
                    };
                    break;

                case 'perpetual':
                    productInclude.required = true;
                    productInclude.separate = false;
                    productInclude.where = {
                        start_date: { [Op.is]: null },
                        expiry_date: { [Op.is]: null }
                    };
                    break;

                case 'active':
                    productInclude.required = true;
                    productInclude.separate = false;
                    productInclude.where = {
                        [Op.or]: [
                            { start_date: { [Op.lte]: now }, expiry_date: { [Op.gt]: now } },
                            { start_date: { [Op.is]: null }, expiry_date: { [Op.is]: null } }
                        ]
                    };
                    break;

                case 'expired':
                    productInclude.required = true;
                    productInclude.separate = false;
                    productInclude.where = { expiry_date: { [Op.lt]: now } };
                    break;

                case 'unpurchased':
                    productInclude.required = false;
                    productInclude.separate = false; // fetch separately for pagination
                    // whereClause['$products.id$'] = { [Op.is]: null };
                    productInclude.where = { id: { [Op.is]: null } };
                    break;

                default:
                    productInclude.required = false;
                    productInclude.separate = true;
                    break;
            }
        }
        return productInclude;
    };

    public async show(id: number): Promise<Customer | any> {
        try {
            const daysToGoCalculation = `
            CASE
                WHEN \`CustomerProduct\`.\`expiry_date\` IS NOT NULL
                THEN DATEDIFF(\`CustomerProduct\`.\`expiry_date\`, CURDATE())
                ELSE NULL
            END
        `;

            const customer = await Customer.findByPk(id, {
                include: [
                    {
                        model: CustomerProduct,
                        as: 'products',
                        where: { parent_id: null },
                        required: false,
                        separate: true,
                        attributes: {
                            include: [[Sequelize.literal(daysToGoCalculation), 'days_to_go']]
                        },
                        order: [
                            [Sequelize.literal(daysToGoCalculation), 'ASC']
                        ],
                        include: [
                            {
                                model: Product,
                                as: 'product',
                                attributes: ['id', 'name', 'type', 'identification_code'],
                                include: [
                                    { model: Category, attributes: ['id', 'name', 'type'] }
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
                    },
                    BillingAddress,
                    ShippingAddress,
                    {
                        model: Employee,
                        include: [Designation, Department],
                    },
                    {
                        model: Subscription,
                        separate: true,
                        order: [[SORT_BY, SORT_ORDER]],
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
                                    {
                                        model: Subscription,
                                        include: [
                                            { model: Plan, attributes: ['id', 'name', 'no_of_tickets'] },
                                        ],
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        model: FieldVisit,
                        as: 'fieldVisits',
                    },
                    {
                        model: CustomCategory,
                        as: 'customCategory',
                        attributes: ['id', 'name']
                    },
                    {
                        model: EntityTags,
                        as: 'entityTags',
                        attributes: ['id'],
                        include: [
                            { model: Tags, as: 'tags', attributes: ['id', 'name'] }
                        ]
                    },
                ],
            });

            if (!customer) return false;

            // Convert to plain JSON
            const customerJson = customer.toJSON();

            customerJson.tags = customerJson.entityTags?.map((et: any) => et.tags?.id).filter(Boolean);
            // Safely enrich products
            customerJson.products = customerJson.products?.map((cp: any) => {
                const hasExpiryDate = cp.expiry_date !== null;

                return {
                    ...cp,
                    can_be_renewed: hasExpiryDate && (!cp.renewals || cp.renewals.length === 0),

                };
            });

            return customerJson;

        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<Customer | any> {
        // Start a transaction
        const transaction = await database.transaction();

        try {
            const userId = data.user?.id;

            // Create customer within transaction
            const customer = await Customer.create(data, {
                hooks: true,
                individualHooks: true,
                userId,
                transaction // Pass transaction to the operation
            });

            if (!customer) {
                await transaction.rollback();
                return false;
            }

            // Create contact person only if valid fields are present
            if (
                data.contact_person &&
                data.contact_person.first_name?.trim() &&
                data.contact_person.last_name?.trim() &&
                data.contact_person.phone?.trim() &&
                data.contact_person.email?.trim() &&
                data.contact_person.is_contact_person?.trim()
            ) {
                data.contact_person.customer_id = customer.id;
                await Employee.create(data.contact_person, { transaction });
            }

            // Commit the transaction if everything succeeded
            await transaction.commit();
            return customer;

        } catch (error: Error | any) {
            // Rollback the transaction if any error occurs
            if (transaction) await transaction.rollback();
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<Customer | any> {
        try {
            const customer = await Customer.findByPk(id);
            if (!customer) {
                return false;
            }
            return await customer.update(data);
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

    public async list(search: string): Promise<Customer[] | any> {
        try {
            let whereClause: any = {
                status: { [Op.eq]: 'active' }
            };

            if (search) {
                whereClause.company = { [Op.like]: `%${search}%` };
            }

            return await Customer.findAll({
                where: whereClause,
                order: [["id", "DESC"]],
                attributes: ["id", "company"]
            });
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async createProducts(data: any): Promise<CustomerProduct[] | any> {
        try {
            const { customer_id, product_id, billing_address_id, parent_id, quantity, start_date, expiry_date, invoice_no, product_type, description, renewal_id, status, vendor, domain_tenant, payment_terms } = data;

            const customerProducts = product_id.map((productId: number) => ({
                customer_id,
                billing_address_id,
                product_id: productId,
                quantity,
                start_date,
                expiry_date,
                invoice_no,
                product_type,
                description,
                vendor,
                domain_tenant,
                payment_terms,
                parent_id: product_type === 'addon' ? parent_id : null,
                renewal_id: product_type === 'renewal' ? renewal_id : null,
                created_by: data?.user?.id,
                status: status || 'active',
            }));
            const result = await CustomerProduct.bulkCreate(customerProducts);
            if (renewal_id) {
                await CustomerProduct.update({ status: 'renewed' }, { where: { id: renewal_id } });
            }

            if (!result || result.length === 0) {
                throw new Error('Failed to create customer products.');
            }

            const daysToGoCalculation = `
                        CASE
                            WHEN \`CustomerProduct\`.\`expiry_date\` IS NOT NULL
                            THEN DATEDIFF(\`CustomerProduct\`.\`expiry_date\`, CURDATE())
                            ELSE NULL
                        END
                    `;

            const createdProducts = await CustomerProduct.findAll({
                where: {
                    id: result.map((item) => item.id), // Get all newly created IDs
                },
                attributes: {
                    include: [
                        [Sequelize.literal(daysToGoCalculation), 'days_to_go']
                    ]
                },
                include: [
                    {
                        model: Product,
                        as: 'product',
                        attributes: ['id', 'name', 'type', 'identification_code'],
                        include: [
                            {
                                model: Category,
                                as: 'category',
                                attributes: ['id', 'name', 'type']
                            }
                        ]
                    },
                    {
                        model: CustomerProduct,
                        as: 'renewal_order_parent',
                        attributes: ['id', 'status'],
                    },
                    {
                        model: CustomerProduct,
                        as: 'renewals',
                        attributes: ['id', 'start_date', 'expiry_date', 'product_id', 'quantity', 'invoice_no', 'product_type', 'description', 'parent_id'] // only need ID to check existence
                    }

                ],
            });
            const enrichedProducts = createdProducts.map(cp => {
                const json = cp.get({ plain: true }); // Proper way to convert to plain object
                return {
                    ...json,
                    can_be_renewed: !json.renewals || json.renewals.id === null
                };
            });

            return enrichedProducts;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async showProduct(id: number, filterByCategory = true): Promise<CustomerProduct | any> {
        try {
            const daysToGoCalculation = `
                        CASE
                            WHEN \`CustomerProduct\`.\`expiry_date\` IS NOT NULL
                            THEN DATEDIFF(\`CustomerProduct\`.\`expiry_date\`, CURDATE())
                            ELSE NULL
                        END
                    `;
            const product = await CustomerProduct.findByPk(id, {
                attributes: {
                    include: [
                        [Sequelize.literal(daysToGoCalculation), 'days_to_go']
                    ]
                },
                include: [
                    {
                        model: Product,
                        as: 'product',
                        attributes: ['id', 'name', 'type', 'identification_code'],
                        include: [
                            {
                                model: Category,
                                as: 'category',
                                attributes: ['id', 'name', 'type'],
                                where: {
                                    status: 'active',
                                    type: 'subscription'
                                },
                                required: filterByCategory ? true : false, // INNER JOIN
                            }
                        ]
                    },
                    {
                        model: Customer,
                        as: 'customer',
                        attributes: ['id', 'company'],
                        include: [
                            { model: BillingAddress, required: false, separate: true },
                        ]
                    },
                    {
                        model: User,
                        as: 'createdBy',
                        attributes: ['id', 'name']
                    },
                    {
                        model: CustomerProduct,
                        as: 'renewals',
                        attributes: ['id', 'start_date', 'expiry_date', 'product_id', 'quantity', 'invoice_no', 'product_type', 'description', 'parent_id'] // only need ID to check existence
                    }
                ]
            });
            if (!product) {
                return false;
            }
            const json = product.toJSON();

            return {
                ...json,
                can_be_renewed: !json.renewals || json.renewals.length === 0
            };

        } catch (error: Error | any) {
            log.error("Error in customerRepository.showProduct", error);
            throw new Error(error.message);
        }
    }

    public async updateProduct(id: number, data: any): Promise<CustomerProduct | any> {
        try {
            const product = await CustomerProduct.findByPk(id);
            if (!product) {
                return false;
            }
            if (data.product_type === 'addon') {
                data.parent_id = data.product_id;
            }
            await CustomerProduct.update(data, { where: { id } });
            return this.showProduct(id, false);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async listCustomerProduct(id: number): Promise<{ id: number; name: string }[] | false> {

        try {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const customerProducts = await CustomerProduct.findAll({
                include: [
                    {
                        model: Product,
                        attributes: ['id', 'name'],
                        as: 'product',
                        include: [
                            {
                                model: Category,
                                as: 'category',
                                attributes: ['type'],
                            }
                        ]
                    },
                ],
                attributes: ['id', 'product_id', 'createdAt', 'expiry_date'], // Include expiry_date from CustomerProduct
                raw: true,
                nest: true,
                order: [['createdAt', 'DESC']], // Order by the latest created product first
                where: {
                    customer_id: id,  // Ensure we are filtering for the correct customer
                    [Op.and]: [
                        {
                            [Op.or]: [
                                // For subscription products
                                {
                                    '$product.category.type$': 'subscription',
                                    expiry_date: { [Op.gt]: today } // Only active subscriptions with expiry_date
                                },
                                // For non-subscription products
                                {
                                    '$product.category.type$': { [Op.ne]: 'subscription' },
                                    // No expiry_date check for non-subscription products
                                }
                            ]
                        }
                    ]
                }
            });
            // If no products found, return false
            if (customerProducts.length === 0) {
                console.log("No products found for customer ID", id);
            }

            // Deduplicate and get the latest non-subscription product
            const uniqueProducts = customerProducts.reduce((acc: any, cp: any) => {
                const productId = cp.product_id;

                // For non-subscription products, we only want the latest purchase
                if (cp.product.category.type !== 'subscription') {
                    if (!acc[productId]) {
                        acc[productId] = cp; // Store the first occurrence (latest purchase due to DESC order)
                    }
                } else {
                    // For subscription products, we always include them (as long as they're active)
                    acc[productId] = cp; // Since we've filtered active subscriptions above
                }

                return acc;
            }, {});

            // Extract the final list of products
            const latestProductsList = Object.values(uniqueProducts);
            return latestProductsList.map((cp: any) => ({
                id: cp.id,
                name: cp.product.name,
            }));
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    public fetchValidCustomerProducts = async (customerId: number): Promise<CustomerProduct | null> => {
        try {
            const currentDate = new Date();
            let whereClause: any = {
                expiry_date: { [Op.gt]: currentDate },
                invoice_no: { [Op.ne]: null },
                status: { [Op.eq]: 'active' },
                customer_id: { [Op.eq]: customerId },
            };
            const customerProducts = await CustomerProduct.findOne({
                where: whereClause,
            });
            return customerProducts;
        } catch (error: any) {
            log.error("Error in fetching customer products", error);
            throw new Error(error.message || "Error in fetching customer products");
        }
    }

    /**
     * Fetches the latest active subscription plan for a customer.
     * @param id - The customer ID.
     * @returns A promise that resolves to the latest active subscription plan or null if not found.
     */
    public latestPlan = async (id: number): Promise<Subscription | any> => {
        try {
            const subscription = await Subscription.findOne({
                where: {
                    customer_id: id,
                    status: 'active',
                    end_date: {
                        [Op.gte]: new Date(),
                    },
                },
                order: [['createdAt', 'DESC']],
            });

            if (!subscription) {
                return null;
            }
            const plan = await this.plansService.show(subscription.plan_id);
            const result = {
                ...plan.toJSON(),
                subscription_id: subscription.id,
            };
            return result;
        } catch (error: Error | any) {
            log.error("Error in CustomerService latestPlan method", error);
            throw new Error(error.message);
        }
    }

    /**
     * Imports customer data from an Excel file.
     * @param data - The Excel file data.
     * @param requestData - The request data containing user information.
     * @returns A promise that resolves to an array of created Customer instances.
     */
    public async import(data: any, requestData: any): Promise<Customer[]> {
        try {
            // Parse Excel file
            const workbook = xlsx.read(data.buffer, { type: "buffer" });
            const sheetName = workbook.SheetNames[0];
            const sheetData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

            // Filter out rows with missing required fields and map to customer/employee objects
            const validRows = sheetData.filter((row: any) => {
                const company = row["Company"] || row['company'];
                return company;
            });

            // Map data once instead of looping twice
            const customerData = await Promise.all(validRows.map(async (row: any) => {
                const company = row["Company"] || row['company'];
                const existingCustomer = await Customer.findOne({
                    where: { company: company }
                });
                console.log("Existing customer found:", existingCustomer);
                if (existingCustomer) {
                    if (row['First Name'] || row['first_name'] || row['Email'] || row['email'] || row['Contact Person Phone'] || row['contact_person_phone']) {
                        // Update existing customer with contact person details
                        const contactPersonData: any = {
                            first_name: row["First Name"] || row['first_name'] || 'N/A',
                            last_name: row["Last Name"] || row['last_name'] || null,
                            email: row["Email"] || row['email'] || null,
                            phone: row["Contact Person Phone"] || row['contact_person_phone'] || null,
                        }
                        const existingEmployee = await Employee.findOne({
                            where: {
                                customer_id: existingCustomer.id,
                                is_contact_person: 1,
                            }
                        });
                        if (existingEmployee) {
                            // Update existing contact person
                            await existingEmployee.update(contactPersonData).catch((error: any) => {
                                log.error("Error updating contact person for existing customer", error);
                            });
                        } else {
                            // Create new contact person
                            contactPersonData.customer_id = existingCustomer.id;
                            await Employee.create(contactPersonData).catch((error: any) => {
                                log.error("Error creating contact person for existing customer", error);
                            });
                        }
                    }
                    return null;
                }
                return {
                    company,
                    gst_no: row["GST No"] || row['gst_no'] || null,
                    phone: row["Phone"] || row['phone'] || null,
                    official_email: row["Official Email"] || row['official_email'] || null,
                    website: row["Website"] || row['website'] || null,
                    industry_type: row["Industry Type"] || row['industry_type'] || "other",
                    employee_count: row["Employee Count"] || row['employee_count'] || null,
                    currency: row["Currency"] || row['currency'] || null,
                    is_admin_company: 'no',
                    address: row["Address"] || row['address'] || null,
                    city: row["City"] || row['city'] || null,
                    state: row["State"] || row['state'] || null,
                    country: row["Country"] || row['country'] || null,
                    zipcode: row["Zipcode"] || row['zipcode'] || null,
                    source: row["Source"] || row['source'] || null,
                    status: 'active',
                    created_by: requestData?.user?.id || null
                };
            }));
            // Bulk create customers
            const filteredCustomerData = customerData.filter((c) => c !== null);
            const createdCustomers = await Customer.bulkCreate(filteredCustomerData, {
                validate: true,
                returning: true,
            });

            // Create employees for each customer
            const employeesToCreate = createdCustomers.map((customer: any, i: number) => {
                const row = validRows[i] as any;
                const company = customer.company;

                return {
                    first_name: row["First Name"] || row['first_name'] || 'N/A',
                    last_name: row["Last Name"] || row['last_name'] || null,
                    email: row["Email"] || row['email'] || null,
                    phone: row["Contact Person Phone"] || row['contact_person_phone'] || null,
                    gender: row["Gender"] || row['gender'] || 'other',
                    is_contact_person: 1,
                    avatar: null,
                    designation_id: null,
                    department_id: null,
                    customer_id: customer.id || customer.dataValues.id,
                };
            });
            // console.log("Employees to create:", employeesToCreate);
            // Bulk create employees
            if (employeesToCreate.find((employee: any) => employee.customer_id && employee.email && employee.phone)) {
                await Employee.bulkCreate(employeesToCreate, {
                    updateOnDuplicate: ['email', 'phone'],
                });
            }


            return createdCustomers;
        } catch (error: any) {
            log.error("Error in CustomerService import method", error);
            throw new Error(error);
        }
    }

    public async sendEmail(id: number, data: any): Promise<any> {
        try {
            const emailType = data.type;
            const operator = emailType === 'expired' ? Op.lt : Op.gte;
            const customerProduct = await CustomerProduct.findOne({
                where: { id: id, expiry_date: { [operator]: new Date() } },
                include: [
                    {
                        model: Customer,
                        as: 'customer',
                        attributes: ['id', 'company', 'official_email'],
                    },
                    {
                        model: Product,
                        as: 'product',
                        attributes: ['id', 'name'],
                    },
                ],
                raw: true,
                nest: true,
            });
            if (!customerProduct) {
                return false;
            }
            const template =
                emailType === 'expired'
                    ? 'product-expiry-reminder'
                    : 'product-upcoming-expiry';

            const subject =
                emailType === 'expired'
                    ? 'Product Expired Notice'
                    : 'Upcoming Product Expiry Notice';
            const email = await sendEmail(customerProduct.customer.official_email, subject, template, { customer: customerProduct.customer.company, product: customerProduct.product.name, expiry_date: customerProduct.expiry_date });
            if (!email) {
                log.error("Error in sending email", email);
                return false;
            }
            log.info(`Email sent to ${customerProduct.customer.official_email}`);
            return true;

        } catch (error: Error | any) {
            log.error("Error in CustomerService sendEmail method", error);
            throw new Error(error.message);
        }
    }

    private async groupByStatus(customers: Customer[]) {
        const groupedCustomers = customers.reduce((acc: any, customer) => {
            const status = customer.status;
            if (!acc[status]) {
                acc[status] = [];
            }
            acc[status].push(customer);
            return acc;
        }, {});
        return groupedCustomers;
    }

    public async changeStatus(id: number, data: any): Promise<Customer | any> {
        try {
            const { status } = data;
            const customer = await Customer.findByPk(id);
            if (!customer) {
                return false;
            }
            await Customer.update({ status }, { where: { id } });
            return this.show(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
}