import Department from "../models/department";
import Designation from "../models/designation";
import { DepartmentService } from "../services/department.service";
import { Op } from "sequelize";
import SystemLogs from "../models/system.logs";
import User from "../models/user";

const departmentService = new DepartmentService();

const dto = {
    name: "Test Department",
    description: "Test Description",
    user: { id: 1 },
};

const updateDto = {
    id: 1,
    name: "Updated Department",
    description: "Updated Description",
    user: { id: 1 },
};

describe("DepartmentService", () => {
    let mockDepartmentCreate: jest.SpyInstance;
    let mockDepartmentUpdate: jest.SpyInstance;
    let mockDepartmentFindAll: jest.SpyInstance;
    let mockDepartmentFindByPk: jest.SpyInstance;
    let mockDepartmentDestroy: jest.SpyInstance;
    let mockSystemLogsCreate: jest.SpyInstance;
    let mockDepartmentCount: jest.SpyInstance;
    let mockUserFindByPk: jest.SpyInstance;


    beforeEach(() => {
        // Mock Department and SystemLogs methods
        mockDepartmentCreate = jest.spyOn(Department, "create").mockResolvedValue(dto as any);
        mockDepartmentUpdate = jest.spyOn(Department, "update").mockResolvedValue([1]);
        mockDepartmentFindAll = jest.spyOn(Department, "findAll").mockResolvedValue([]);
        mockDepartmentFindByPk = jest.spyOn(Department, "findByPk").mockResolvedValue(updateDto as any);
        mockDepartmentDestroy = jest.spyOn(Department, "destroy").mockResolvedValue(1);
        mockSystemLogsCreate = jest.spyOn(SystemLogs, "create").mockResolvedValue(1);
        mockDepartmentCount = jest.spyOn(Department, "count").mockResolvedValue(0);
        mockUserFindByPk = jest.spyOn(User, "findByPk").mockResolvedValue({ id: 1, name: "Test User" } as any);
    });

    afterEach(() => {
        jest.restoreAllMocks(); // Restore all mocks after each test
    });

    describe("create", () => {
        it("should create a new department entry", async () => {
            const result = await departmentService.create(dto);
            expect(result).toEqual(dto); // Expect the created DTO
            expect(mockDepartmentCreate).toHaveBeenCalledWith(dto);
        });
    });

    describe("update", () => {
        it("should update an existing department entry", async () => {
            const result = await departmentService.update(updateDto.id, updateDto);
            expect(result).toEqual([1]);
            expect(mockDepartmentFindByPk).toHaveBeenCalledWith(updateDto.id);
            expect(mockDepartmentUpdate).toHaveBeenCalledWith(
                { ...updateDto },
                { where: { id: updateDto.id } }
            );
        });

        it("should return false if no department is found for update", async () => {
            mockDepartmentUpdate.mockResolvedValue([0]);
            const result = await departmentService.update(999, updateDto);
            expect(result).toEqual([0]);
            expect(mockDepartmentUpdate).toHaveBeenCalledWith(updateDto, { where: { id: updateDto.id } });
        });
    });

    describe("show", () => {
        it("should retrieve a department", async () => {
            const result = await departmentService.show(updateDto.id);
            expect(result).toEqual(updateDto);
            expect(mockDepartmentFindByPk).toHaveBeenCalledWith(updateDto.id, {
                include: [
                    {
                        model: Designation,
                        as: "designations",
                        attributes: ["id", "name"],
                    },
                ],
            });
        });
    });

    describe("destroy", () => {
        it("should destroy an existing department entry", async () => {
            jest.spyOn(User, 'findAll').mockResolvedValue([]);
            const result = await departmentService.delete(updateDto.id, updateDto);
            expect(result).toEqual(1);
            expect(mockDepartmentDestroy).toHaveBeenCalledWith({ where: { id: updateDto.id } });
        });
    });

    describe("departmentTable", () => {
        it("should get department table data", async () => {
            const result = await departmentService.findAll("test", 10, 0, "name", "asc", "");
            expect(result).toEqual({
                totalRecords: 0,
                filteredRecords: 0,
                department: [],
            });
            expect(mockDepartmentFindAll).toHaveBeenCalledWith({
                where: {
                    [Op.or]: [
                        { name: { [Op.like]: `%test%` } },
                        { description: { [Op.like]: `%test%` } },
                    ],
                },
                limit: 10,
                offset: 0,
                order: [["name", "asc"]],
                include: [
                    {
                        model: Designation,
                        as: "designations",
                        attributes: ["id", "name"],
                    },
                ],
            });
            expect(mockDepartmentFindAll).toHaveBeenCalledTimes(1);
            expect(mockDepartmentCount).toHaveBeenCalledTimes(2);
        });
    });
});
