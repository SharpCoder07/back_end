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

describe('ProfilingService', () => {
    let createMock: jest.SpyInstance;
    let findOneMock: jest.SpyInstance;
    let updateMock: jest.SpyInstance;
    let destroyMock: jest.SpyInstance;

    beforeEach(() => {
        createMock = jest.spyOn(Profiling, 'create').mockResolvedValue(null);
        findOneMock = jest.spyOn(Profiling, 'findOne').mockResolvedValue(createDto as any);
        updateMock = jest.spyOn(Profiling, 'update').mockResolvedValue( updateDto as any);
        destroyMock = jest.spyOn(Profiling, 'destroy').mockResolvedValue(1);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('create', () => {
        it('should create a new profiling entry', async () => {
            const result = await profilingService.create(createDto);
            expect(result).toBeNull(); // If `create` returns null
            expect(createMock).toHaveBeenCalledWith(createDto);
        });

        it('should throw an error if creation fails', async () => {
            const errorMock = new Error('Mock error');
            createMock.mockRejectedValue(errorMock);
            await expect(profilingService.create(createDto)).rejects.toThrowError(errorMock.message);
        });
    });

    describe('update', () => {
        it('should update a profiling entry', async () => {
            const result = await profilingService.update(Number(updateDto.id), updateDto);
            expect(result).toEqual(updateDto);
            expect(updateMock).toHaveBeenCalledWith(updateDto, { where: { id: updateDto.id } });
        });

        it('should throw an error if update fails', async () => {
            const errorMock = new Error('Update failed');
            updateMock.mockRejectedValue(errorMock);
            await expect(profilingService.update(Number(updateDto.id), updateDto)).rejects.toThrowError(errorMock.message);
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
            const result = await profilingService.delete(Number(updateDto.id));
            expect(result).toEqual(1);
            expect(destroyMock).toHaveBeenCalledWith({ where: { id: updateDto.id } });
        });

        it('should throw an error if deletion fails', async () => {
            const errorMock = new Error('Deletion failed');
            destroyMock.mockRejectedValue(errorMock);
            await expect(profilingService.delete(Number(updateDto.id))).rejects.toThrowError(errorMock.message);
        });
    });
});
