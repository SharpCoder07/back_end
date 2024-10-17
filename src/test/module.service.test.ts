import { ModuleService } from "../services/module.service";
import { Module } from "../models/module";
import { Op } from "sequelize";

const moduleService = new ModuleService();

describe("ModuleService", () => {
    let mockModuleFindAll: jest.SpyInstance;
    let mockModuleFindOne: jest.SpyInstance;
    let mockModuleCreate: jest.SpyInstance;

    beforeEach(() => {
        mockModuleFindAll = jest.spyOn(Module, 'findAll').mockResolvedValue([]);
        mockModuleFindOne = jest.spyOn(Module, 'findOne').mockResolvedValue(null);
        mockModuleCreate = jest.spyOn(Module, 'create').mockResolvedValue(null);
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
                    parent_id: { [Op.is]: null } as any,
                    status: "active"
                },
                attributes: [ 'name'],
                include: [
                    {
                        model: Module,
                        as: 'child',
                        attributes: ['name'],
                    },
                ]
            });
        });
    });

    // Test case for findById method
    describe("findById", () => {
        it("should return a module by ID", async () => {
            const mockModule = { id: 1, name: 'Test Module', parent_id: null, status: 'active' };
            mockModuleFindOne.mockResolvedValue(mockModule);

            const result = await moduleService.show(1);
            expect(result).toEqual(mockModule);
            expect(mockModuleFindOne).toHaveBeenCalledWith({
                attributes: ['id', 'name', 'parent_id', 'status'],
                include: [
                    {
                        model: Module,
                        as: 'child',
                        attributes: ['name'],
                    },
                ], where: { id: 1 }
            });
        });
    });

    // Test case for create method
    describe("create", () => {
        it("should create a new module", async () => {
            const mockCreateDto = { name: 'New Module', parent_id: null, status: 'active' };
            mockModuleCreate.mockResolvedValue(mockCreateDto);

            const result = await moduleService.create(mockCreateDto);
            expect(result).toEqual(mockCreateDto);
            expect(mockModuleCreate).toHaveBeenCalledWith(mockCreateDto);
        });

        it("should throw an error if creation fails", async () => {
            const errorMock = new Error('Creation failed');
            mockModuleCreate.mockRejectedValue(errorMock);

            await expect(moduleService.create({ name: 'New Module', parent_id: null, status: 'active' }))
                .rejects.toThrowError(errorMock.message);
        });
    });
});
