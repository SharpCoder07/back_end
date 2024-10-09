export interface IReadRepository<T> {
    index(): Promise<T[]>;
    show(id: number): Promise<T>;
    find(id: number): Promise<T>
}