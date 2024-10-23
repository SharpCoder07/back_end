import Lead from '../models/lead';
import { LeadService } from '../services/lead.service';
import { LeadRepository } from '../repositories/lead.repository';
import { UpdateLeadDto } from '../dto/lead/lead.update.dto';
import { CreateLeadDto } from '../dto/lead/lead.create.dto';
import { Op } from "sequelize";
import User from '../models/user';


const leadRepository = new LeadRepository();
const leadService = new LeadService(leadRepository);
const dto: CreateLeadDto = {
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
    assigned_by: 1
};
const updateDto: UpdateLeadDto = {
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
    assigned_by: 1
};
const metadata = {
    ipAddress: '127.0.0.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
    userId: 1,
};

describe('LeadService', () => {
    // Declare these values to hold the spy instances of the Lead model methods.
    // We need to hold these values so that we can restore the original implementation
    // after each test using `jest.restoreAllMocks()`.
    let mockLeadCreate: jest.SpyInstance;
    let mockLeadUpdate: jest.SpyInstance;
    let mockLeadFindAll: jest.SpyInstance;
    let mockLeadFindByPk: jest.SpyInstance;
    let mockLeadDestroy: jest.SpyInstance;

    beforeEach(() => {
        // Mock the methods of the Lead model
        // We are using jest.spyOn() to mock the methods of the Lead model
        // This allows us to control the output of the methods and assert that they are called with the correct arguments
        // .mockResolvedValue() is used to specify the value that the method should resolve with
        // We are using 'as any' to tell TypeScript to ignore the type of the resolved value
        // This is necessary because the type of the resolved value is not the same as the type of the method itself
        mockLeadCreate = jest.spyOn(Lead, 'create').mockResolvedValue(dto as any);
        mockLeadUpdate = jest.spyOn(Lead, 'update').mockResolvedValue(updateDto as any);
        mockLeadFindAll = jest.spyOn(Lead, 'findAll').mockResolvedValue([]);
        mockLeadFindByPk = jest.spyOn(Lead, 'findByPk').mockResolvedValue(updateDto as any);
        mockLeadDestroy = jest.spyOn(Lead, 'destroy').mockResolvedValue(1);
    });

    afterEach(() => {
        jest.restoreAllMocks(); // Restore original implementation after each test
    });

    describe('create', () => {
        it('should create a new lead entry', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await leadService.create(dto, ipAddress, userAgent, userId);
            expect(result).toEqual(dto);
            expect(mockLeadCreate).toHaveBeenCalledWith(dto);
        });
    });

    describe('update', () => {
        it('should update an existing lead entry', async () => {
            // Exclude 'id' from the update data
            const { id: _, ...updateData } = updateDto;

            // Mock implementation should return the updated lead
            mockLeadUpdate.mockResolvedValue(updateDto);
            const { ipAddress, userAgent, userId } = metadata;

            const result = await leadService.update(Number(updateDto.id), updateDto, ipAddress, userAgent, userId);

            // The result should now return the updated lead object
            expect(result).toEqual(updateDto);

            // Verify the update call was made correctly
            expect(mockLeadFindByPk).toHaveBeenCalledWith(updateDto.id);
        });
    });

    describe('destroy', () => {
        it('should destroy an existing lead entry', async () => {
            const { ipAddress, userAgent, userId } = metadata;

            const result = await leadService.delete(1, ipAddress, userAgent, userId);
            expect(result).toEqual(1);
            expect(mockLeadDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });

    describe('getLeadTable', () => {
        it('should get lead table', async () => {
            // Mock the findAll method to return a sample result
            mockLeadFindAll.mockResolvedValue([]);

            const result = await leadService.getLeadTable('test', 10, 0, 'name', 'asc', '');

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
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
                include: [
                    { model: User, as: 'assignedTo', attributes: ['id', 'name'] },
                    { model: User, as: 'assignedBy', attributes: ['id', 'name'] }
                ]
            });
        });
    });
})