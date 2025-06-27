import Category from "../models/category";
import { CreateCategoryDto } from "../dto/category/category.create.dto";
import { UpdateCategoryDto } from "../dto/category/category.update.dto";
import { CategoryService } from "../services/category.service";
import { Op } from "sequelize";
import { STATUS, TYPE } from "../utils/enum.data";

const categoryService = new CategoryService();

const createDto: CreateCategoryDto = {
    name: "Test Category",
    slug: "test-category",
    type: TYPE.REGULAR,
    image: "http://example.com/image.png",
    description: "This is a test category",
    status: STATUS.ACTIVE
};

const updateDto: UpdateCategoryDto = {
    name: "Updated Category",
    slug: "updated-category",
    type: TYPE.REGULAR,
    image: "http://example.com/updated-image.png",
    description: "This is an updated test category",
    status: STATUS.ACTIVE,
};

describe("CategoryService", () => {
    let mockCategoryCreate: jest.SpyInstance;
    let mockCategoryUpdate: jest.SpyInstance;
    let mockCategoryFindAll: jest.SpyInstance;
    let mockCategoryFindByPk: jest.SpyInstance;
    let mockCategoryDestroy: jest.SpyInstance;
    let mockCategoryCount: jest.SpyInstance;

    beforeEach(() => {
        mockCategoryCreate = jest.spyOn(Category, "create").mockResolvedValue(createDto as any);
        mockCategoryUpdate = jest.spyOn(Category, "update").mockResolvedValue([1] as any);
        mockCategoryFindAll = jest.spyOn(Category, "findAll").mockResolvedValue([] as any);
        mockCategoryFindByPk = jest.spyOn(Category, "findByPk").mockResolvedValue(createDto as any);
        mockCategoryDestroy = jest.spyOn(Category, "destroy").mockResolvedValue(1);
        mockCategoryCount = jest.spyOn(Category, "count").mockResolvedValue(0);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe("create", () => {
        it("should create a category", async () => {
            const result = await categoryService.create(createDto);
            expect(mockCategoryCreate).toHaveBeenCalledWith(createDto);
            expect(result).toEqual(createDto);
        });
    });

    describe("update", () => {
        it("should update a category", async () => {
            const result = await categoryService.update(1, updateDto);
            expect(mockCategoryUpdate).toHaveBeenCalledWith(updateDto, { where: { id: 1 } });
            expect(result).toEqual([1]);
        });
    });

    describe("show", () => {
        it("should return false if category not found", async () => {
            mockCategoryFindByPk.mockResolvedValue(null);
            const result = await categoryService.show(999);
            expect(mockCategoryFindByPk).toHaveBeenCalledWith(999);
            expect(result).toBe(null);
        });
        it("should find a category by primary key", async () => {
            const result = await categoryService.show(1);
            expect(mockCategoryFindByPk).toHaveBeenCalledWith(1);
            expect(result).toEqual(createDto);
        });
    });

    describe("delete", () => {
        it("should delete a category", async () => {
            const result = await categoryService.delete(1);
            expect(mockCategoryDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
            expect(result).toBe(1);
        });
    });

    describe("categoryList", () => {
        it("should return a list of categories", async () => {
            const result = await categoryService.categoryList();
            expect(mockCategoryFindAll).toHaveBeenCalledWith({
                attributes: ['id', 'name', 'type'],
                where: {
                    status: STATUS.ACTIVE
                },
            });
            expect(result).toEqual([]);
        });
    });

    describe("findAll", () => {
        it("should return a list of categories", async () => {
            const params = {
                search: "",
                limit: 10,
                offset: 0,
                sortBy: "id",
                sortOrder: "DESC",
                filters: {}
            };
            const result = await categoryService.index(params);
            expect(mockCategoryFindAll).toHaveBeenCalledWith({
                where: {},
                order: [[params.sortBy || "id", params.sortOrder || "DESC"]],
                limit: params.limit,
                offset: params.offset
            });
            expect(result).toEqual({
                categories: [],
                totalRecords: 0,
                filteredRecords: 0,
                totalPages: 0,
                currentPage: 1
            });
        });
    });
});
