import { TaskRepository } from "../repositories/task.repository";

export class TaskService {
    private taskRepository: TaskRepository;
    constructor() {
        this.taskRepository = new TaskRepository();
    }
    public async index() {
        return await this.taskRepository.index();
    }
    public async show(id: number | any) {
        return await this.taskRepository.show(id);
    }
    public async create(data: any) {
        return await this.taskRepository.create(data);
    }
    public async update(id: number | any, data: any) {
        return await this.taskRepository.update(id, data);
    }
    public async destroy(id: number | any) {
        return await this.taskRepository.destroy(id);
    }
    public async taskTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        return await this.taskRepository.taskTable(search, limit, offset, sortBy, sortOrder, filters);
    }
    public async changeStatus(id: number | any, status: string) {
        return await this.taskRepository.changeStatus(id, status);
    }
    public async changePriority(id: number, priority: string) {
        return await this.taskRepository.changePriority(id, priority);
    }
}