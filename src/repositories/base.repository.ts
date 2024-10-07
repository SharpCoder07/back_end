import { ReadRepositoryInterface } from "./interfaces/read.repository.interface";
import { WriteRepositoryInterface } from "./interfaces/write.repository.interface";

export abstract class BaseRepository<T> implements WriteRepositoryInterface<T>, ReadRepositoryInterface<T>{
    public findAll(attributes?: any[]): Promise<T[]> {
        throw new Error("Method not implemented.");
    }
    public findOne(id: number | string): Promise<T> {
        throw new Error("Method not implemented.");
    }
    public create(item: T): Promise<T> {
        throw new Error("Method not implemented.");
    }
    public update(id: number | string, item: T[]): Promise<T> {
        throw new Error("Method not implemented.");
    }
    public delete(id: number | string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

}