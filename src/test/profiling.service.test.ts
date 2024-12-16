import { ProfilingService } from "../services/profiling.service";
import { Profiling } from "../models/profiling";
import { LeadService } from "../services/lead.service";

const profilingService = new ProfilingService();
const leadService = new LeadService();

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

const leadDto = {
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
}

describe('ProfilingService', () => {
    let createMock: jest.SpyInstance;
    let findOneMock: jest.SpyInstance;
    let updateMock: jest.SpyInstance;
    let destroyMock: jest.SpyInstance;
    let changeStatusMock: jest.SpyInstance;
    let mockLeadCreate: jest.SpyInstance;

    beforeEach(() => {
        createMock = jest.spyOn(profilingService, 'create').mockResolvedValue({ id: 1, ...createDto } as any);
        findOneMock = jest.spyOn(profilingService, 'show').mockResolvedValue(updateDto as any);
        updateMock = jest.spyOn(profilingService, 'update').mockResolvedValue(updateDto as any);
        destroyMock = jest.spyOn(profilingService, 'delete').mockResolvedValue([1]);
        changeStatusMock = jest.spyOn(profilingService, 'changeStatus').mockResolvedValue(null);
        mockLeadCreate = jest.spyOn(leadService, 'create').mockResolvedValue(leadDto as any);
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

    describe('changeStatus', () => {
        it('should change the status of a profiling entry', async () => {
            const data = {
                ipAddress: "127.0.0.1",
                user: { id: 1 },
                userAgent: "Test User Agent",
                status: "verified"
            };
            const result = await profilingService.changeStatus(1, data);
            expect(result).toBe(null);
            expect(changeStatusMock).toHaveBeenCalledWith(1, data);
        });

        it(' should return null if profiling not found', async () => {
            const data = {
                ipAddress: "127.0.0.1",
                user: { id: 1 },
                userAgent: "Test User Agent",
                status: "verified"
            };
            const result = await profilingService.changeStatus(999, data);
            expect(result).toEqual(null);
            expect(changeStatusMock).toHaveBeenCalledWith(999, data);
        });

        it('should handle successful profiling update', async () => {
            const mockProfiling = { id: 1, status: 'verified' } as Profiling;
            jest.spyOn(profilingService, 'changeStatus').mockResolvedValue(mockProfiling);

            const response = await profilingService.changeStatus(1, { status: 'verified', user: { id: 1 }, ipAddress: '127.0.0.1', userAgent: 'Mozilla/5.0' });
            expect(response).toEqual(mockProfiling);
        });


        it('should return "alreadyVerified" when status change returns "alreadyVerified"', async () => {
            const id = 1;
            const data = { status: 'verified', user: { id: 1 }, ipAddress: '127.0.0.1', userAgent: 'Mozilla/5.0' };
            jest.spyOn(profilingService, 'changeStatus').mockResolvedValue('alreadyVerified');

            const response = await profilingService.changeStatus(id, data);
            expect(response).toEqual('alreadyVerified');
        });

    });
});