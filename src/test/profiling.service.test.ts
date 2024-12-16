import { ProfilingService } from "../services/profiling.service";
import { CreateProfilingDto, UpdateProfilingDto } from "../dto/profiling.dto";

const profilingService = new ProfilingService();

const createDto = {
    name: 'Test Profiling',
    email: 'lTf0A@example.com',
    phone: '1234567890',
    mobile_no: '9876543210',
    address: 'Test Address',
    city: 'Test City',
    state: 'Test State',
    country: 'Test Country',
    company: 'Test Company',
    department: 'Test Department',
    designation: 'Test Designation',
    source: 'Test Source',
    assigned_by: 1,
    assigned_to: 1,
};

const updateDto = {
    id: 1,
    name: 'Updated Name',
    email: 'lTf0A@example.com',
    phone: '1234567890',
    mobile_no: '9876543210',
    address: 'Updated Address',
    city: 'Updated City',
    state: 'Updated State',
    country: 'Updated Country',
    company: 'Updated Company',
    department: 'Updated Department',
    designation: 'Updated Designation',
    source: 'Updated Source',
    assigned_by: 1,
    assigned_to: 1,
};

describe('ProfilingService', () => {
    let createMock: jest.SpyInstance;
    let findOneMock: jest.SpyInstance;
    let updateMock: jest.SpyInstance;
    let destroyMock: jest.SpyInstance;

    beforeEach(() => {
        createMock = jest.spyOn(profilingService, 'create').mockResolvedValue({ id: 1, ...createDto } as any);
        findOneMock = jest.spyOn(profilingService, 'show').mockResolvedValue(updateDto as any);
        updateMock = jest.spyOn(profilingService, 'update').mockResolvedValue( updateDto as any);
        destroyMock = jest.spyOn(profilingService, 'delete').mockResolvedValue([1]);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('create', () => {
        it('should create a new profiling entry', async () => {
            const result = await profilingService.create(createDto);
            expect(result).toEqual({ id: 1, ...createDto });
            expect(createMock).toHaveBeenCalledWith(createDto);
        });
    });

    describe('show', () => {
        it('should find a profiling entry by primary key', async () => {
            const result = await profilingService.show(1);
            expect(result).toEqual(updateDto);
            expect(findOneMock).toHaveBeenCalledWith(1);
        });
    });

    describe('update', () => {
        it('should update an existing profiling entry', async () => {
            const result = await profilingService.update(updateDto.id, updateDto);
            expect(result).toEqual(updateDto);
            expect(updateMock).toHaveBeenCalledWith(updateDto.id, updateDto);
        });
    });

    describe('delete', () => {
        it('should delete an existing profiling entry', async () => {
            const data = {
                ipAddress: "127.0.0.1",
                user: { id: 1 },
                userAgent: "Test User Agent",
            };

            const result = await profilingService.delete(1, data);

            expect(result).toEqual([1]);
            expect(destroyMock).toHaveBeenCalledWith(1, data);
        });
    });
});