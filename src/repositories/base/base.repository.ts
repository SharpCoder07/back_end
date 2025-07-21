import { IReadRepository } from '../interfaces/read.interface';
import { IWriteRepository } from '../interfaces/write.interface';
export class BaseRepository<T> implements IReadRepository<T>, IWriteRepository<T> {
    async index(): Promise<T[]> {
        throw new Error('Method not implemented.');
    }
    async show(id: number | string): Promise<T> {
        throw new Error('Method not implemented.');
    }
    async find(id: number | string): Promise<T> {
        throw new Error('Method not implemented.');
    }
    async create(data: T): Promise<T> {
        throw new Error('Method not implemented.');
    }
    async update(id: number | string, data: T): Promise<T> {
        throw new Error('Method not implemented.');
    }
    async delete(id: number | string): Promise<T> {
        throw new Error('Method not implemented.');
    }
    async bulkCreate(data: T[]): Promise<T[]> {
        throw new Error('Method not implemented.');
    }
}