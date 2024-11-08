import { GroupService } from "../services/groups.service";
import Group from "../models/group";
import { Op } from "sequelize";
import { CreateGroupDto } from "../dto/group/groups.create.dto";
import { UpdateGroupDto } from "../dto/group/groups.update.dto";
import CheckList from "../models/checklist";
import SystemLogs from "../models/system.logs";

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
const metadata = {
    ipAddress: '127.0.0.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
    userId: 1,
};

describe("GroupService", () => {
    let mockGroupCreate: jest.SpyInstance;
    let mockGroupUpdate: jest.SpyInstance;
    let mockGroupFindAll: jest.SpyInstance;
    let mockGroupFindByPk: jest.SpyInstance;
    let mockGroupDestroy: jest.SpyInstance;
    let mockGroupCount: jest.SpyInstance;
    let mockSystemLogsCreate: jest.SpyInstance;

    beforeEach(() => {
        mockGroupCreate = jest.spyOn(Group, 'create').mockResolvedValue({id:1, ...createDto});
        mockGroupUpdate = jest.spyOn(Group, 'update').mockResolvedValue([1]);
        mockGroupFindAll = jest.spyOn(Group, 'findAll').mockResolvedValue([]);
        mockGroupFindByPk = jest.spyOn(Group, 'findByPk').mockResolvedValue(updateDto as any);
        mockGroupDestroy = jest.spyOn(Group, 'destroy').mockResolvedValue(1);
        mockGroupCount = jest.spyOn(Group, 'count').mockResolvedValue(0);
        mockSystemLogsCreate = jest.spyOn(SystemLogs, 'create').mockResolvedValue(null);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('create', () => {
        it('should create a new group', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await groupService.create(createDto, ipAddress, userAgent, userId);
            expect(result).toEqual({ id: 1, ...createDto });
            expect(mockGroupCreate).toHaveBeenCalledWith(createDto);
            expect(mockSystemLogsCreate).toHaveBeenCalledWith({
                actioned_by: 1,
                type: 'groups',
                type_id: 1,
                action: 'created',
                data: createDto,
                ip_address: '127.0.0.1',
                user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
                message: 'Group created successfully'
            })
        });
    });

    describe('update', () => {
        it('should update a group', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await groupService.update(updateDto.id, updateDto, ipAddress, userAgent, userId);
            expect(result).toEqual([1]);
            expect(mockGroupUpdate).toHaveBeenCalledWith({ ...updateDto }, { where: { id: updateDto.id } });
        });
    });

    describe('destroy', () => {
        it('should delete a group by ID', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await groupService.destroy(updateDto.id, ipAddress, userAgent, userId);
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