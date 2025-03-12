import { ModuleService } from "../services/module.service";
import { Module } from "../models/module";
import SystemLogs from "../models/system.logs";

const moduleService = new ModuleService();

const createDto: any = {
    name: 'Test Module',
    parent_id: null,
    status: 'active',
    user : {
        id: 1
    }
};

const updateDto: any = {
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
    let mockSystemLogsCreate: jest.SpyInstance;

    beforeEach(() => {
        mockModuleFindAll = jest.spyOn(Module, 'findAll').mockResolvedValue([]);
        mockModuleFindOne = jest.spyOn(Module, 'findOne').mockResolvedValue(null);
        mockModuleCreate = jest.spyOn(Module, 'create').mockResolvedValue(createDto);
        mockModuleFindByPk = jest.spyOn(Module, 'findByPk').mockResolvedValue(updateDto);
        mockSystemLogsCreate = jest.spyOn(SystemLogs, "create").mockResolvedValue(1);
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
                    status: 'active',
                },
                attributes: ['id', 'name', 'label', 'parent_id'],
                group: ['id', 'name', 'label', 'parent_id'],
                order: [['name', 'ASC']],
            });
        });
    });

    describe('findById', () => {
        it('should return a module by ID', async () => {
            const result = await moduleService.show(1);

            expect(result).toEqual(updateDto);
            expect(mockModuleFindByPk).toHaveBeenCalledWith(
                1,
                {
                    attributes: ['id', 'name', 'parent_id', 'label', 'status'],
                    include: [
                        {
                            model: Module,
                            as: 'child',
                            attributes: ['name'],
                        },
                    ],
                }
            );
        });
    });
    describe("create", () => {
        it("should create a new module", async () => {
            const result = await moduleService.create(createDto);
            expect(result).toEqual(createDto);
            expect(mockModuleCreate).toHaveBeenCalledWith(createDto);
        });

        it("should throw an error if creation fails", async () => {
            const errorMock = new Error('Creation failed');
            mockModuleCreate.mockRejectedValue(errorMock);
            await expect(moduleService.create({ name: 'New Module', parent_id: null, status: 'active' }))
                .rejects.toThrowError(errorMock.message);
        });
    });
});
