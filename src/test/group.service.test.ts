import { GroupService } from "../services/groups.service";
import Group from "../models/group";
import { Op } from "sequelize";
import { CreateGroupDto } from "../dto/groups/groups.create.dto";
import { UpdateGroupDto } from "../dto/groups/groups.update.dto";
import CheckList from "../models/checklist";

const groupService = new GroupService();
let createDto: CreateGroupDto = {
    name: "test group",
    description: "test description",
    label: "test label",
};
let updateDto: UpdateGroupDto = {
    id: 1,
    label: "test label",
    name: "test group",
    description: "test description",
};

describe("GroupService", () => {
    let mockGroupCreate: jest.SpyInstance;
    let mockGroupUpdate: jest.SpyInstance;
    let mockGroupFindAll: jest.SpyInstance;
    let mockGroupFindByPk: jest.SpyInstance;
    let mockGroupDestroy: jest.SpyInstance;
    let mockGroupCount: jest.SpyInstance;

    beforeEach(() => {
        mockGroupCreate = jest.spyOn(Group, 'create').mockResolvedValue(null);
        mockGroupUpdate = jest.spyOn(Group, 'update').mockResolvedValue([1]);
        mockGroupFindAll = jest.spyOn(Group, 'findAll').mockResolvedValue([]);
        mockGroupFindByPk = jest.spyOn(Group, 'findByPk').mockResolvedValue(updateDto as any);
        mockGroupDestroy = jest.spyOn(Group, 'destroy').mockResolvedValue(1);
        mockGroupCount = jest.spyOn(Group, 'count').mockResolvedValue(0);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('create', () => {
        it('should create a new group', async () => {
            const result = await groupService.create(createDto);
            expect(result).toEqual(null);
            expect(mockGroupCreate).toHaveBeenCalledWith(createDto);
        });
    });

    describe('update', () => {
        it('should update a group', async () => {
            const result = await groupService.update(updateDto.id, updateDto);
            expect(result).toEqual([1]);
            expect(mockGroupUpdate).toHaveBeenCalledWith({ ...updateDto }, { where: { id: updateDto.id } });
        });
    });

    describe('destroy', () => {
        it('should delete a group by ID', async () => {
            const result = await groupService.destroy(updateDto.id);
            expect(result).toEqual(1);
            expect(mockGroupDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });

    describe('findAll', () => {
        it('should return all groups', async () => {
            const result = await groupService.index('test', 10, 0, 'name', 'asc');
            expect(result).toEqual({
                totalRecords: 0,
                filteredRecords: 0,
                groups: []
            });
            expect(mockGroupFindAll).toHaveBeenCalledWith({
                where: {
                    [Op.or]: [
                        { label: { [Op.like]: `%test%` } },
                        { name: { [Op.like]: `%test%` } },
                        { description: { [Op.like]: `%test%` } },
                    ]
                },
                limit: 10,
                offset: 0,
                order: [['name', 'ASC']],
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
            });
            expect(mockGroupFindAll).toHaveBeenCalledTimes(1);
            expect(mockGroupCount).toHaveBeenCalledTimes(2);
        });
    });

    describe('findByPk', () => {
        it('should return a group by ID', async () => {
            const result = await groupService.show(updateDto.id);
            expect(result).toEqual(updateDto);
            expect(mockGroupFindByPk).toHaveBeenCalledWith(updateDto.id);
        });
    });
    describe('getGroupsWithChecklists', () => {
        it('should return all groups', async () => {
            const result = await groupService.getGroupsWithChecklists();
            expect(result).toEqual([]);
            expect(mockGroupFindAll).toHaveBeenCalledWith({
                attributes: ['id', 'name'],
                include: [{ model: CheckList, as: 'checklists', attributes: ['id', 'name'] }],
            })
        });
    });
})