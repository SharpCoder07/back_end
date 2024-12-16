import { ModuleService } from "../services/module.service";
import { Module } from "../models/module";
import { Op } from "sequelize";
import { mock } from "node:test";

const moduleService = new ModuleService();

const createModule: any = {
    name: 'Test Module',
    parent_id: null,
    status: 'active'
};

const updateModule: any = {
    id: 1,
    name: 'Updated Module',
    parent_id: null,
    status: 'active'
};

describe("ModuleService", () => {
    let mockModuleFindAll: jest.SpyInstance;
    let mockModuleFindOne: jest.SpyInstance;
    let mockModuleCreate: jest.SpyInstance;
    let mockModuleFindByPk: jest.SpyInstance;

    beforeEach(() => {
        mockModuleFindAll = jest.spyOn(Module, 'findAll').mockResolvedValue([]);
        mockModuleFindOne = jest.spyOn(Module, 'findOne').mockResolvedValue(null);
        mockModuleFindOne = jest.spyOn(Module, 'findOne').mockResolvedValue(null);
        mockModuleCreate = jest.spyOn(Module, 'create').mockResolvedValue(null);
        mockModuleFindByPk = jest.spyOn(Module, 'findByPk').mockResolvedValue(updateModule);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    // Test case for findAll method
    describe("findAll", () => {
        it("should return an array of modules", async () => {
            const result = await moduleService.index();
            expect(result).toEqual([]);
            expect(mockModuleFindAll).toHaveBeenCalledWith({
                where: {
                    status: "active"
                },
                attributes: [ 'name'],
                include: [
                    {
                        model: Module,
                        as: 'child',
                        attributes: ['name'],
                    },
                ],
                order: [['name', 'ASC']]
            });
        });
    });

    describe('findById', () => {
        it('should return a module by ID', async () => {
            const result = await moduleService.show(1);

            expect(result).toEqual(updateModule);
            expect(mockModuleFindByPk).toHaveBeenCalledWith(
                1,
                {
                    attributes: ['id', 'name', 'parent_id', 'label', 'status'],
                    include: [
                        {
                            as: 'child',
                            attributes: ['name'],
                            model: Module,
                        },
                    ],
                }
            );
        });
    });

    describe("create", () => {
        it("should create a new module", async () => {
            mockModuleCreate.mockResolvedValue(createModule);

            const result = await moduleService.create(createModule);
            expect(result).toEqual(createModule);
            expect(mockModuleCreate).toHaveBeenCalledWith(createModule);
        });

        it("should throw an error if creation fails", async () => {
            const errorMock = new Error('Creation failed');
            mockModuleCreate.mockRejectedValue(errorMock);

            await expect(moduleService.create({ name: 'New Module', parent_id: null, status: 'active' }))
                .rejects.toThrowError(errorMock.message);
        });
    });
});
