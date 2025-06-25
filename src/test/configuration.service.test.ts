import { Configurations } from "../models/configurations";
import { ConfigurationService } from "../services/configurations.service";
import { ConfigurationRepository } from "../repositories/configurations.repository";
import { UpdateConfigurationsDto } from "../dto/configuration/configurations.update.dto";
import { CreateConfigurationsDto } from "../dto/configuration/configurations.create.dto";
import { Op } from "sequelize";

const configurationsRepository = new ConfigurationRepository();
const configurationsService = new ConfigurationService(configurationsRepository);

const dto: CreateConfigurationsDto = {
    name: 'Test Name',
    type: 'Test Type',
    value: ['Test Value'],
};

const updateDto: UpdateConfigurationsDto = {
    id: 1,
    name: 'Test Name',
    type: 'Test Type',
    value: ['Test Value'],
};

describe('ConfigurationsService', () => {
    let mockConfigurationsCreate: jest.SpyInstance;
    let mockConfigurationsUpdate: jest.SpyInstance;
    let mockConfigurationsFindAll: jest.SpyInstance;
    let mockConfigurationsFindByPk: jest.SpyInstance;
    let mockConfigurationsDestroy: jest.SpyInstance;
    let mockConfigurationsFindOne: jest.SpyInstance;
    let mockConfigurationsCount: jest.SpyInstance;

    beforeEach(() => {
        mockConfigurationsCreate = jest.spyOn(Configurations, 'create').mockResolvedValue(dto as any);
        mockConfigurationsUpdate = jest.spyOn(Configurations, 'update').mockResolvedValue([1, [updateDto]] as any);
        mockConfigurationsFindAll = jest.spyOn(Configurations, 'findAll').mockResolvedValue([]);
        mockConfigurationsFindByPk = jest.spyOn(Configurations, 'findByPk').mockResolvedValue(updateDto as any);
        mockConfigurationsDestroy = jest.spyOn(Configurations, 'destroy').mockResolvedValue(1);
        mockConfigurationsFindOne = jest.spyOn(Configurations, 'findOne').mockResolvedValue(updateDto as any);
        mockConfigurationsCount = jest.spyOn(Configurations, 'count').mockResolvedValue(0);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('create', () => {
        it('should create a new configuration', async () => {
            const data = { name: 'Test Name', company_id: 1, type: 'Test Type', status: 'active' };
            mockConfigurationsFindOne.mockResolvedValue(null);
            mockConfigurationsCreate.mockResolvedValue({ id: 1, ...data });

            const result = await configurationsService.create(data);
            expect(result).toEqual({ id: 1, ...data });
        });
        test('should throw an error if configuration already exists', async () => {
            mockConfigurationsCreate.mockRejectedValue(new Error('Configuration already exists'));
            await expect(configurationsService.create(dto)).rejects.toThrow('Configuration already exists');
        })
    });

    describe('update', () => {
        it('should update a configuration', async () => {
            const result = await configurationsService.update(updateDto.id, updateDto);
            expect(result).toEqual(updateDto);
            expect(mockConfigurationsUpdate).toHaveBeenCalledWith(updateDto,
                { where: { id: 1 } }
            );
        });
    });

    describe('destroy', () => {
        it('should destroy a configuration', async () => {
            const result = await configurationsService.delete(1);
            expect(result).toEqual(1);
            expect(mockConfigurationsDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });

    describe('findAll', () => {
        it('should get configurations find all', async () => {
            mockConfigurationsFindAll.mockResolvedValue([]);
            let params = {
                search: 'test',
                limit: 10,
                offset: 0,
                sortBy: 'name',
                sortOrder: 'asc',
                settingType: 'Test Type',
                filters: {},
                name: 'Test Name'
            };
            const result = await configurationsService.findAll(params);
            expect(result).toEqual({
                configuration: [],
                filteredRecords: 0,
                totalRecords: 0,
                totalPages: 0,
                currentPage: 1,
            });
            expect(mockConfigurationsFindAll).toHaveBeenCalledWith({
                where: {
                    [Op.or]: [
                        { name: { [Op.like]: `%test%` } },
                        { type: { [Op.like]: `%test%` } },
                        { value: { [Op.like]: `%test%` } },
                    ],
                    type: 'Test Type',
                    name: 'Test Name',
                },
                order: [['name', 'asc']],
                limit: 10,
                offset: 0,
            });
            expect(mockConfigurationsCount).toHaveBeenCalledTimes(2);
        });
    });
});
