export interface WriteRepositoryInterface<T>{
    create(item: T): Promise<T>;
    update(id: number | string, item: T[]): Promise<T>
    delete(id: number | string): Promise<boolean>;
}