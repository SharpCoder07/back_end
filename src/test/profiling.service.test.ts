import Profiling from '../models/profiling'; // Assuming this is your model file
import { CreateProfilingDto, UpdateProfilingDto } from '../dto/profiling.dto';
import { ProfilingService } from '../services/profiling.service';
import { ProfilingRepository } from '../repositories/profiling.repository';

const profilingRepository = new ProfilingRepository();
const profilingService = new ProfilingService(profilingRepository);

const createDto: CreateProfilingDto = {
    name: 'Test Profiling',
    email: 'lTf0A@example.com',
    phone_no: '1234567890',
    mobile_no: '9876543210',
    address: 'Test Address',
    city: 'Test City',
    state: 'Test State',
    country: 'Test Country',
    company: 'Test Company',
    department: 'Test Department',
    designation: 'Test Designation',
    source: 'Test Source',
};

const updateDto: UpdateProfilingDto = {
    name: 'Updated Name',
    email: 'lTf0A@example.com',
    phone_no: '1234567890',
    mobile_no: '9876543210',
    address: 'Updated Address',
    city: 'Updated City',
    state: 'Updated State',
    country: 'Updated Country',
    company: 'Updated Company',
    department: 'Updated Department',
    designation: 'Updated Designation',
    source: 'Updated Source',
    id: 1
};
const metadata = {
    ipAddress: '127.0.0.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
    userId: 1,
};

describe('ProfilingService', () => {
    let createMock: jest.SpyInstance;
    let findOneMock: jest.SpyInstance;
    let updateMock: jest.SpyInstance;
    let destroyMock: jest.SpyInstance;

    beforeEach(() => {
        createMock = jest.spyOn(Profiling, 'create').mockResolvedValue({ id: 1, ...createDto });
        findOneMock = jest.spyOn(Profiling, 'findOne').mockResolvedValue(createDto as any);
        updateMock = jest.spyOn(Profiling, 'update').mockResolvedValue( updateDto as any);
        destroyMock = jest.spyOn(Profiling, 'destroy').mockResolvedValue(1);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('create', () => {
        it('should create a new profiling entry', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await profilingService.create(createDto, ipAddress, userAgent, userId);
            expect(result).toEqual({ id: 1, ...createDto });
            expect(createMock).toHaveBeenCalledWith(createDto);
        });

        it('should throw an error if creation fails', async () => {
            const errorMock = new Error('Mock error');
            createMock.mockRejectedValue(errorMock);
            const { ipAddress, userAgent, userId } = metadata;
            await expect(profilingService.create(createDto, ipAddress, userAgent, userId)).rejects.toThrowError(errorMock.message);
        });
    });

    describe('update', () => {
        it('should update a profiling entry', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await profilingService.update(Number(updateDto.id), updateDto, ipAddress, userAgent, userId);
            expect(result).toEqual(updateDto);
            expect(updateMock).toHaveBeenCalledWith(updateDto, { where: { id: updateDto.id } });
        });

        it('should throw an error if update fails', async () => {
            const errorMock = new Error('Update failed');
            updateMock.mockRejectedValue(errorMock);
            const { ipAddress, userAgent, userId } = metadata;
            await expect(profilingService.update(Number(updateDto.id), updateDto, ipAddress, userAgent, userId)).rejects.toThrowError(errorMock.message);
        });
    });

    describe('getById', () => {
        it('should return a profiling entry by id', async () => {
            const result = await profilingService.show( Number(updateDto.id));
            expect(result).toEqual(createDto);
            expect(findOneMock).toHaveBeenCalledWith({ where: { id: updateDto.id } });
        });
    });

    describe('deleteById', () => {
        it('should delete a profiling entry', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await profilingService.delete(Number(updateDto.id), ipAddress, userAgent, userId);
            expect(result).toEqual(1);
            expect(destroyMock).toHaveBeenCalledWith({ where: { id: updateDto.id } });
        });

        it('should throw an error if deletion fails', async () => {
            const errorMock = new Error('Deletion failed');
            destroyMock.mockRejectedValue(errorMock);
            const { ipAddress, userAgent, userId } = metadata;
            await expect(profilingService.delete(Number(updateDto.id), ipAddress, userAgent, userId)).rejects.toThrowError(errorMock.message);
        });
    });
});
