export interface ReadRepositoryInterface<T>{
    findAll(attributes?: any[]): Promise<T[]>;
    findById(id: number | string): Promise<T>;
}