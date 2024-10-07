export interface ReadRepositoryInterface<T>{
    findAll(attributes?: any[]): Promise<T[]>;
    findOne(id: number | string): Promise<T>;
}