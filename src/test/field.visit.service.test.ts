import { FieldVisitService } from '../services/field.visit.service';
import FieldVisit from '../models/field.visit';
import SystemLogs from '../models/system.logs';
import { CreateFieldVisitDto } from '../dto/field-visit/create.field.visit.dto';
import { UpdateFieldVisitDto } from '../dto/field-visit/update.field.visit.dto';
import { plainToClass } from 'class-transformer';
import { validate } from 'class-validator';
import Customer from '../models/customer';
import User from '../models/user';
import Notification from '../models/notification';
import { Op } from 'sequelize';

const fieldVisitService = new FieldVisitService();
const createDto: CreateFieldVisitDto = {
    customer_id: 1,
    visit_date: new Date(),
    origin: 'Test Location',
    destination: 'Test Description',
    contact_person_name: 'John Doe',
    contact_person_number: '1234567890',
    contact_person_email: 'john.doe@example.com',
    remarks: 'Test Remark',
    purpose: 'Test Purpose',
    image: 'https://example.com/image.png',
};
const updateDto: UpdateFieldVisitDto = {
    id: 1,
    customer_id: 1,
    visit_date: new Date(),
    origin: 'Updated Location',
    destination: 'Updated Description',
    contact_person_name: 'Jane Doe',
    contact_person_number: '0987654321',
    contact_person_email: 'jane.doe@example.com',
    remarks: 'Updated Remark',
    purpose: 'Updated Purpose',
    image: 'https://example.com/updated-image.png',
    status: 'completed',
};

const user: any = {
    id: 1,
};

describe('FieldVisitService', () => {
    let mockFieldVisitCreate: jest.SpyInstance;
    let mockFieldVisitUpdate: jest.SpyInstance;
    let mockFieldVisitFindAll: jest.SpyInstance;
    let mockFieldVisitFindByPk: jest.SpyInstance;
    let mockFieldVisitDestroy: jest.SpyInstance;
    let mockFieldVisitCount: jest.SpyInstance;
    let mockSystemLogsCreate: jest.SpyInstance;
    let mockCustomerFindByPk: jest.SpyInstance;
    let mockFieldVisitFindOne: jest.SpyInstance;
    let mockNotificationCreate: jest.SpyInstance;
    let mockNoticationFindByPk: jest.SpyInstance;

    beforeEach(() => {
        mockFieldVisitCreate = jest.spyOn(FieldVisit, 'create').mockResolvedValue(updateDto as any);
        mockFieldVisitUpdate = jest.spyOn(FieldVisit, 'update').mockResolvedValue([1]);
        mockFieldVisitFindAll = jest.spyOn(FieldVisit, 'findAll').mockResolvedValue([updateDto as any]);
        mockFieldVisitFindByPk = jest.spyOn(FieldVisit, 'findByPk').mockResolvedValue(updateDto as any);
        mockFieldVisitDestroy = jest.spyOn(FieldVisit, 'destroy').mockResolvedValue(1);
        mockFieldVisitCount = jest.spyOn(FieldVisit, 'count').mockResolvedValue(1);
        mockSystemLogsCreate = jest.spyOn(SystemLogs, 'create').mockResolvedValue({} as any);
        mockCustomerFindByPk = jest.spyOn(Customer, 'findByPk').mockResolvedValue({ id: 1 } as any);
        mockFieldVisitFindOne = jest.spyOn(FieldVisit, 'findOne').mockResolvedValue(updateDto as any);
        mockNotificationCreate = jest.spyOn(Notification, 'create').mockResolvedValue({} as any);
        mockNoticationFindByPk = jest.spyOn(Notification, 'findByPk').mockResolvedValue({ id: 1 } as any);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('create', () => {
        it('should create a new field visit', async () => {
            const result = await fieldVisitService.create({ ...createDto, user } as any);
            expect(mockFieldVisitCreate).toHaveBeenCalledWith(expect.objectContaining({ ...createDto, user }));
            expect(result).toEqual(updateDto);
        });

        it('should validate the create DTO', async () => {
            const errors = await validate(plainToClass(CreateFieldVisitDto, createDto));
            expect(errors.length).toBe(0);
        });
    });

    describe('update', () => {
        it('should update an existing field visit', async () => {
            const result = await fieldVisitService.update(updateDto.id, { ...updateDto, user } as any);
            expect(mockFieldVisitUpdate).toHaveBeenCalledWith(expect.objectContaining({ ...updateDto, user }), { where: { id: updateDto.id } });
            expect(result).toEqual(updateDto);
        });

        it('should validate the update DTO', async () => {
            const errors = await validate(plainToClass(UpdateFieldVisitDto, updateDto));
            expect(errors.length).toBe(1);
        });
    });

    describe('get', () => {
        it('should retrieve a field visit by ID', async () => {
            const result = await fieldVisitService.get(updateDto.id);
            expect(mockFieldVisitFindByPk).toHaveBeenCalledWith(updateDto.id, {
                include: [
                    {
                        model: Customer,
                        as: 'customer',
                        attributes: ['id', 'company']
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
                    {
                        model: User,
                        as: 'updatedBy',
                        attributes: ['id', 'name'],
                    },
                ],
            });
            expect(result).toEqual(updateDto);
        });
    });

    describe('getByUserId', () => {
        it('should retrieve all field visits for a user', async () => {
            const result = await fieldVisitService.getByUserId(user.id);
            expect(mockFieldVisitFindOne).toHaveBeenCalledWith({
                where: { created_by: user.id },
                include: [
                    {
                        model: Customer,
                        as: 'customer',
                        attributes: ['id', 'company']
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
                    {
                        model: User,
                        as: 'updatedBy',
                        attributes: ['id', 'name'],
                    },
                ],
            });
            expect(result).toEqual(updateDto);
        });
    });

    describe('delete', () => {
        it('should delete a field visit by ID', async () => {
            const result = await fieldVisitService.delete(updateDto.id, { user });
            expect(mockFieldVisitDestroy).toHaveBeenCalledWith({ where: { id: updateDto.id } });
            expect(result).toBe(1);
        });
    });

    describe('findAll', () => {
        it('should retrieve all field visits with pagination and filters', async () => {
            const attributes = { limit: 10, offset: 0, sortBy: 'id', sortOrder: 'ASC' };
            const mockResult = [updateDto as any]; // Your mocked field visit result
            mockFieldVisitFindAll.mockResolvedValueOnce(mockResult);
            const result = await fieldVisitService.findAll(attributes);
            expect(mockFieldVisitFindAll).toHaveBeenCalledWith(expect.objectContaining({
                limit: 10,
                offset: 0,
                logging: true,
                order: [['id', 'ASC']],
                include: [
                    { model: Customer, as: 'customer', attributes: ['id', 'company'] },
                    { model: User, as: 'assignedTo', attributes: ['id', 'name'] },
                    { model: User, as: 'createdBy', attributes: ['id', 'name'] },
                    { model: User, as: 'assignedBy', attributes: ['id', 'name'] },
                    { model: User, as: 'updatedBy', attributes: ['id', 'name'] },
                ],
            }));

            expect(result).toEqual({
                currentPage: 1,
                totalPages: 1,
                totalRecords: 1,
                filteredRecords: 1,
                fieldVisits: mockResult,
            });
        });
    });

    describe('assign', () => {
        it('should assign a field visit to a user', async () => {
            const fieldVisitId = [1, 2, 3]; // Example field visit IDs
            const assignedToUserId = 99;
            const mockUser = { id: 99 }; // Mock the user performing the action
            const input = {
                field_visit_ids: fieldVisitId,
                assigned_to: assignedToUserId,
                user: mockUser,
            };

            mockFieldVisitUpdate.mockResolvedValue([1]); // mock Sequelize update result
            mockFieldVisitFindByPk.mockResolvedValue(updateDto); // mock return of updated object
            const result = await fieldVisitService.assign(mockUser.id, input);
            expect(mockFieldVisitUpdate).toHaveBeenCalledWith(
                { assigned_to: assignedToUserId, },
                {
                    where: {
                        id: { [Op.in]: fieldVisitId },
                    }
                }
            );
            expect(result).toEqual([1]);
        });
    });

    describe('changeStatus', () => {
        it('should change the status of a field visit', async () => {
            const input = {
                status: 'completed',
                user,
            };
            const result = await fieldVisitService.changeStatus(user.id, input);
           expect(mockFieldVisitUpdate).toHaveBeenCalledWith(
                { status: 'completed' },
                { where: { id: 1 } }
                );

            expect(result).toEqual(updateDto);
        });
    });

});

