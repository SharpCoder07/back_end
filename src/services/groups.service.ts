import GroupsRepository  from "../repositories/groups.repository";


export class GroupService {
    private groupsReposigory: GroupsRepository
    constructor() {
        this.groupsReposigory = new GroupsRepository();
    }
    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string) {
        return await this.groupsReposigory.groupTable( search, limit, offset, sortBy, sortOrder);
    }
    public async show(id: number | any) {
        return await this.groupsReposigory.show(id);
    }
    public async create(data: any) {
        return await this.groupsReposigory.create(data);
    }
    public async update(id: number | any, data: any) {
        return await this.groupsReposigory.update(id, data);
    }
    public async destroy(id: number | any) {
        return await this.groupsReposigory.delete(id);    
    }
    public async getGroupsWithChecklists() {
        try {
            return await this.groupsReposigory.getGroupsWithChecklists();
        } catch (error:any) {
            throw new Error(error.message);
        }
    }
}