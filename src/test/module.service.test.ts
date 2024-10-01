import { ModuleService } from "../services/module.service";
import { Module } from "../models/module";

const moduleService = new ModuleService();

describe("ModuleService", () => {
    let mockModuleFindAll: jest.SpyInstance;

    beforeEach(() => {
        mockModuleFindAll = jest.spyOn(Module, 'findAll').mockResolvedValue([]);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe("findAll", () => {
        it("should return an array of modules", async () => {
            const result = await moduleService.index();
            expect(result).toEqual([]);
            expect(mockModuleFindAll).toHaveBeenCalledWith({
                where: {
                    parent_id: null,
                    status: "active"
                },
                attributes: ['id', 'name', 'parent_id', 'status'],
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

})