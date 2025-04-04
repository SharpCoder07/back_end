import { Lead } from '../models/lead';
import { LeadService } from '../services/lead.service';
import { Op } from "sequelize";
import User from '../models/user';
import SystemLogs from '../models/system.logs';
import { mock } from 'node:test';
import Product from '../models/product';


const leadService = new LeadService();
const dto = {
    name: 'Test Lead',
    email: 'Test Email',
    phone: 'Test Phone',
    company: 'Test Company',
    source: 'Test Source',
    tags: 'Test Tags',
    value: 'Test Value',
    department: 'Test Department',
    designation: 'Test Designation',
    website: 'Test Website',
    lastContact: 'Test Last Contact',
    address: 'Test Address',
    zipcode: 'Test Zipcode',
    city: 'Test City',
    state: 'Test State',
    country: 'Test Country',
    assigned_to: 1,
    assigned_by: 1,
    product_id: 1,
    user: {
        id: 1
    }
};
const updateDto = {
    id: 1,
    name: 'Updated Lead',
    email: 'Updated Email',
    phone: 'Updated Phone',
    company: 'Updated Company',
    source: 'Updated Source',
    tags: 'Updated Tags',
    department: 'Test Department',
    designation: 'Test Designation',
    website: 'Test Website',
    value: 'Updated Value',
    lastContact: 'Updated Last Contact',
    address: 'Updated Address',
    zipcode: 'Updated Zipcode',
    city: 'Updated City',
    state: 'Updated State',
    country: 'Updated Country',
    assigned_to: 1,
    assigned_by: 1,
    product_id: 1,
    user: {
        id: 1
    }
};

describe('LeadService', () => {
    let mockLeadCreate: jest.SpyInstance;
    let mockLeadUpdate: jest.SpyInstance;
    let mockLeadFindAll: jest.SpyInstance;
    let mockLeadFindByPk: jest.SpyInstance;
    let mockLeadDestroy: jest.SpyInstance;
    let mockSystemLogsCreate: jest.SpyInstance;

    beforeEach(() => {
        mockLeadCreate = jest.spyOn(Lead, 'create').mockResolvedValue(dto as any);
        mockLeadUpdate = jest.spyOn(Lead, 'update').mockResolvedValue(updateDto as any);
        mockLeadFindAll = jest.spyOn(Lead, 'findAll').mockResolvedValue([]);
        mockLeadFindByPk = jest.spyOn(Lead, 'findByPk').mockResolvedValue(updateDto as any);
        mockLeadDestroy = jest.spyOn(Lead, 'destroy').mockResolvedValue(1);
        mockSystemLogsCreate = jest.spyOn(SystemLogs, 'create').mockResolvedValue(1);
    });

    afterEach(() => {
        jest.restoreAllMocks(); // Restore original implementation after each test
    });

    describe('create', () => {
        it('should create a new lead entry', async () => {
            const result = await leadService.create(dto);
            expect(result).toEqual(dto);
            expect(mockLeadCreate).toHaveBeenCalledWith(dto,  {"hooks": true, "individualHooks": true, "userId": 1});
        });
    });

    describe('update', () => {
        it('should update an existing lead entry', async () => {
            mockLeadUpdate.mockResolvedValue(updateDto);
            const result = await leadService.update(Number(updateDto.id), updateDto);
            expect(result).toEqual(updateDto);
            expect(mockLeadFindByPk).toHaveBeenCalledWith(updateDto.id);
        });
    });

    describe('destroy', () => {
        it('should destroy an existing lead entry', async () => {
            const result = await leadService.delete(1, updateDto);
            expect(result).toEqual(1);
            expect(mockLeadDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });

    describe('show', () => {
        it('should retrieve a lead', async () => {
            const result = await leadService.show(1);
            expect(result).toEqual(updateDto);
            expect(mockLeadFindByPk).toHaveBeenCalledWith(updateDto.id, {
                include: [
                    { model: User, as: 'assignedTo', attributes: ['id', 'name'] },
                    { model: User, as: 'assignedBy', attributes: ['id', 'name'] },
                    { model: Product, as: 'product', attributes: ['id', 'name'] }

                ]
            });
        });
    });

    describe('getLeadTable', () => {
        it('should get lead table', async () => {
            mockLeadFindAll.mockResolvedValue([]);
            const result = await leadService.findAll('test', 10, 0, 'name', 'asc', '');
            expect(result).toEqual([]);
            expect(mockLeadFindAll).toHaveBeenCalledWith({
                where: {
                    [Op.or]: [
                        { name: { [Op.like]: `%test%` } },
                        { email: { [Op.like]: `%test%` } },
                        { phone: { [Op.like]: `%test%` } },
                        { company: { [Op.like]: `%test%` } },
                        { value: { [Op.like]: `%test%` } },
                        { department: { [Op.like]: `%test%` } },
                        { designation: { [Op.like]: `%test%` } },
                        { website: { [Op.like]: `%test%` } },
                        { address: { [Op.like]: `%test%` } },
                        { zipcode: { [Op.like]: `%test%` } },
                        { city: { [Op.like]: `%test%` } },
                        { state: { [Op.like]: `%test%` } },
                        { country: { [Op.like]: `%test%` } },
                        { tags: { [Op.like]: `%test%` } },
                        { source: { [Op.like]: `%test%` } },
                        {
                            [Op.or]: [
                                { '$assignedTo.name$': { [Op.like]: `%test%` } },
                                { '$assignedBy.name$': { [Op.like]: `%test%` } },
                            ]
                        }
                    ]
                },
                limit: 10,
                offset: 0,
                order: [['name', 'asc']],
                include: [
                    { model: User, as: 'assignedTo', attributes: ['id', 'name'] },
                    { model: User, as: 'assignedBy', attributes: ['id', 'name'] },
                    { model: Product, as: 'product', attributes: ['id', 'name'] }
                ]
            });
        });
    });
})