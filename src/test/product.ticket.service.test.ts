import { ProductTicketService } from '../services/product.ticket.service';
import { CreateProductTicketDto } from '../dto/product-ticket/create.product.ticket.dto';
import { UpdateProductTicketDto } from '../dto/product-ticket/update.product.ticket.dto';
import { UpdateReferenceTicketDto } from '../dto/product-ticket/update.reference.ticket.dto';
import { UpdateContactPersonDto } from '../dto/product-ticket/update.contact.person.dto';
import { ProductTicket } from '../models/product.ticket';
import Product from '../models/product';
import CustomerProduct from '../models/customer.product';
import Customer from '../models/customer';
import { Employee } from '../models/employee';
import User from '../models/user';
import Designation from '../models/designation';
import SystemLogs from '../models/system.logs';


const productTicketService = new ProductTicketService();
const dto: CreateProductTicketDto = {
    customer_product_id: 1,
    customer_id: 1,
    title: 'Test Product Ticket',
    description: 'Test description',
    status: 'open',
    priority: 'high',
    reference_ticket: '1234',
    document: ['doc1', 'doc2'],
    assigned_to: 1,
    assigned_by: 1,
    creator: 'user'
};

const updateDto: UpdateProductTicketDto = {
    title: 'Test Product Ticket',
    description: 'Test description',
    status: 'open',
    priority: 'high',
    reference_ticket: '1234',
    document: ['doc1', 'doc2'],
    assigned_to: 1,
    assigned_by: 1,
    creator: 'user',
    customer_product_id: 1,
    customer_id: 1
};

    const user = { id: 1 };


describe('ProductTicketService', () => {
    let mockCreateProductTicket: jest.SpyInstance;
    let mockUpdateProductTicket: jest.SpyInstance;
    let mockProductTicketFindOne: jest.SpyInstance;
    let mockProductTicketDestroy: jest.SpyInstance;
    let mockProductTicketCount: jest.SpyInstance;
    let mockProductTicketFindByPk: jest.SpyInstance;
    let mockProductTicketFindAll: jest.SpyInstance;
    let mockCreateSystemLogs: jest.SpyInstance;

    beforeEach(() => {
        mockCreateProductTicket = jest.spyOn(ProductTicket, 'create').mockResolvedValue({ id: 1, ...dto } as any);
        mockUpdateProductTicket = jest.spyOn(ProductTicket, 'update').mockResolvedValue({} as any);
        mockProductTicketFindOne = jest.spyOn(ProductTicket, 'findOne').mockResolvedValue(updateDto as any);
        mockProductTicketDestroy = jest.spyOn(ProductTicket, 'destroy').mockResolvedValue(1);
        mockProductTicketCount = jest.spyOn(ProductTicket, 'count').mockResolvedValue(0);
        mockProductTicketFindByPk = jest.spyOn(ProductTicket, 'findByPk').mockResolvedValue({} as any);
        mockProductTicketFindAll = jest.spyOn(ProductTicket, 'findAll').mockResolvedValue([]);
        mockCreateSystemLogs = jest.spyOn(SystemLogs, 'create').mockResolvedValue({} as any);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    //   describe('create', () => {
    //     it("should be create a new product ticket", async() => {
    //       const result = await productTicketService.create(dto);
    //       expect(result).toEqual({id: 1, ...dto});
    //       expect(mockCreateProductTicket).toHaveBeenCalledWith(dto);
    //     });
    //   });

    describe('show', () => {
        it("should be return a product ticket", async () => {
            const result = await productTicketService.show(1);
            expect(result).toEqual({});
            expect(mockProductTicketFindByPk).toHaveBeenCalledWith(1, {
                include: [
                    {
                        model: Customer,
                        as: 'customer',
                        attributes: ['id', 'company'],
                        include: [
                            {
                                model: Employee,
                                as: 'employees',
                                attributes: ['id', 'first_name', 'last_name', 'email', 'phone', 'avatar'],
                                where: { is_contact_person: true },
                                required: false,  // important!
                                include: [
                                    {
                                        model: Designation,
                                        as: 'designation',
                                        attributes: ['id', 'name'],
                                        required: false
                                    }
                                ],
                            }
                        ]
                    },
                    {
                        model: CustomerProduct,
                        as: 'customerProduct',
                        attributes: ['id', 'quantity'],
                        include: [
                            {
                                model: Product,
                                as: 'product',
                                attributes: ['id', 'name'],
                            }
                        ]
                    },
                    {
                        model: User,
                        as: 'assignedTo',
                        attributes: ['id', 'name'],
                    },
                    {
                        model: User,
                        as: 'createdBy',
                        attributes: ['id', 'name'],
                    },
                    {
                        model: User,
                        as: 'assignedBy',
                        attributes: ['id', 'name'],
                    },
                ]
            });
        });
    });

    describe('getAll', () => {
        it("should be return a list of product tickets", async () => {
            const result = await productTicketService.getAll({});
            const expectedResponse = {
                currentPage: 1,
                filteredRecords: 0,
                totalPages: 0,
                totalRecords: 0,
                unAssignedCount: 0,
                tickets: [],
            }
            expect(result).toEqual(expectedResponse);
            const search = false;
            expect(mockProductTicketFindAll).toHaveBeenCalledWith(
                {
                    include: [
                        {
                            model: Customer,
                            as: 'customer',
                            attributes: ['id', 'company'],
                            required: search ? true : false,
                        },
                        {
                            model: CustomerProduct,
                            as: 'customerProduct',
                            attributes: ['id', 'quantity'],
                            required: search ? true : false,
                            include: [
                                {
                                    model: Product,
                                    as: 'product',
                                    attributes: ['id', 'name'],
                                    required: search ? true : false
                                }
                            ]
                        },
                        {
                            model: User,
                            as: 'assignedTo',
                            attributes: ['id', 'name'],
                        },
                        {
                            model: User,
                            as: 'createdBy',
                            attributes: ['id', 'name'],
                        },
                        {
                            model: User,
                            as: 'assignedBy',
                            attributes: ['id', 'name'],
                        },
                    ],
                    limit: 20,
                    offset: 0,
                    order: [['createdAt', 'DESC']],
                    where: {}
                }
            );
        });
    });

    describe('update', () => {
        it("should be update a product ticket", async () => {
            const result = await productTicketService.update(1, {...updateDto, user});
            expect(result).toEqual({ id: 1, ...updateDto });
            expect(mockProductTicketFindOne).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });

    describe('destroy', () => {
        it("should be delete a product ticket", async () => {
            const result = await productTicketService.destroy(1, {user: {id: 1}});
            expect(result).toEqual(1);
            expect(mockProductTicketDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });

   describe('assign', () => {
  it("should be assign a product ticket", async () => {
    const data = { assigned_to: 1, user: { id: 1 } };
    const result = await productTicketService.assign(1, data);
    expect(result).toEqual({});
   expect(mockProductTicketFindByPk).toHaveBeenCalledWith(1, {
  include: [
    {
      model: Customer,
      as: 'customer',
      attributes: ['id', 'company'],
      include: [
        {
          model: Employee,
          as: 'employees',
          attributes: ['id', 'first_name', 'last_name', 'email', 'phone', 'avatar'],
          required: false, // Add this line
          include: [
            {
              model: Designation,
              as: 'designation',
              attributes: ['id', 'name'],
              required: false
            }
          ],
          where: { is_contact_person: true }
        }
      ]
    },
    {
      model: CustomerProduct,
      as: 'customerProduct',
      attributes: ['id', 'quantity'],
      include: [
        {
          model: Product,
          as: 'product',
          attributes: ['id', 'name'],
        }
      ]
    },
    {
      model: User,
      as: 'assignedTo',
      attributes: ['id', 'name'],
    },
    {
      model: User,
      as: 'createdBy',
      attributes: ['id', 'name'],
    },
    {
      model: User,
      as: 'assignedBy',
      attributes: ['id', 'name'],
    },
  ]
});
  });
});

    describe('fetchByCustomerId', () => {
        it("should be return a list of product tickets", async () => {
            const params = {
                search: '',
                limit: 20,
                offset: 0,
                sortBy: 'createdAt',
                sortOrder: 'DESC',
                filters: {}
            }
            const result = await productTicketService.fetchByCustomerId(1, params);
            const expectedResponse = {
                currentPage: 1,
                filteredRecords: 0,
                totalPages: 0,
                totalRecords: 0,
                tickets: [],
            }
            expect(result).toEqual(expectedResponse);
            expect(mockProductTicketFindAll).toHaveBeenCalledWith(
                {
                    include: [
                        {
                            model: CustomerProduct,
                            as: 'customerProduct',
                            attributes: ['id', 'quantity'],
                            include: [
                                {
                                    model: Product,
                                    as: 'product',
                                    attributes: ['id', 'name']
                                }
                            ]
                        },
                        {
                            model: User,
                            as: 'assignedTo',
                            attributes: ['id', 'name']
                        },
                        {
                            model: User,
                            as: 'assignedBy',
                            attributes: ['id', 'name']
                        },
                        {
                            model: User,
                            as: 'createdBy',
                            attributes: ['id', 'name']
                        },
                        {
                            model: Customer,
                            as: 'customer',
                            attributes: ['id', 'company']
                        }
                    ],
                    limit: 20,
                    offset: 0,
                    order: [['createdAt', 'DESC']],
                    where: { customer_id: 1 }
                }
            );
        });
    });

});