import Profiling from '../models/profiling'; // Assuming this is your model file
import { CreateProfilingDto, UpdateProfilingDto } from '../dtos/profiling.dto';
import { ProfilingService } from '../services/profiling.service';
import { ProfilingRepository } from '../repositories/profiling.repository';

const profilingRepository = new ProfilingRepository();
const profilingService = new ProfilingService(profilingRepository);

describe('ProfilingService', () => {
    let profilingModel: jest.SpyInstance;

    beforeEach(() => {
        profilingModel = jest.spyOn(Profiling, 'create').mockResolvedValue(null);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('create', () => {
        it('should create a new profiling entry', async () => {
            const dto: CreateProfilingDto = {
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

            const result = await profilingService.create(dto);

            expect(result).toBeNull();
            expect(profilingModel).toHaveBeenCalledWith(dto);
        });

        it('should throw an error if creation fails', async () => {
            const errorMock = new Error('Mock error');
            profilingModel.mockRejectedValue(errorMock);

            const dto: CreateProfilingDto = {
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
            await expect(profilingService.create(dto)).rejects.toThrowError(errorMock.message);
        });
    });

    // update method test cases
    describe('update', () => {
        it('should update a profiling entry', async () => {
            const id = 1;
            const dto: UpdateProfilingDto = {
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
                id: 0
            };

            profilingModel.mockResolvedValue(dto);
            const result = await profilingService.update(id, dto);
            const { created_at, updated_at, ...expectedResult } = result;
            expect(result).toEqual(expectedResult);
        });
    });

    // getById method test cases
    describe('getById', () => {
        it('should get a profiling entry by id', async () => {
            const id = 2;
            const result = await profilingService.show(id);
            expect(result).toBeInstanceOf(Profiling);
        });
    });


    // deleteById method test cases
    describe('deleteById', () => {
        it('should delete a profiling entry by id', async () => {
            const id = 27;
            const result = await profilingService.delete(id);
            expect(result).toEqual(0);

        });
    });

});
