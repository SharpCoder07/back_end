import { Tags } from "../models/tags";
import { BaseRepository } from "./base.repository";

export class TagsRepository extends BaseRepository<Tags> {
    constructor() {
        super();
    }

    public async getAll(options?: object): Promise<Tags[]> {
        try {
            return await Tags.findAll({ ...options });
        } catch (error: any) {
            throw error;
        }
    }

    public async get(id: number, options?: object): Promise<Tags | null> {
        try {
            return await Tags.findByPk(id, { ...options });
        } catch (error: any) {
            throw error;
        }
    }

    public async create(data: any): Promise<Tags | any> {
        try {
            const tag = await Tags.create(data);
            return tag;
        } catch (error: any) {
            throw error;
        }
    }

    public async update(id: number, data: any): Promise<Tags | any> {
        try {
            const tag = await this.get(id);
            if (!tag) {
                return false;
            }
            await tag.update(data);
            return tag;
        } catch (error: any) {
            throw error;
        }
    }

    public async delete(id: number): Promise<boolean> {
        try {
            const tag = await this.get(id);
            if (!tag) {
                return false;
            }
            await tag.destroy();
            return true;
        } catch (error: any) {
            throw error;
        }
    }
}