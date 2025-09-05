import { Op } from "sequelize";
import { Tags } from "../models/tags";
import { BaseRepository } from "./base.repository";

export class TagRepository extends BaseRepository<Tags> {
    constructor() {
        super();
    }

    public async getAll(options?: object): Promise<Tags[]> {
        try {
            return await Tags.findAll({ ...options });
        } catch (error: any) {
            console.error('Error in TagRepository.getAll:', error);
            throw error;
        }
    }

    public async get(id: number, options?: object): Promise<Tags | null> {
        try {
            return await Tags.findByPk(id, { ...options });
        } catch (error: any) {
            console.error('Error in TagRepository.get:', error);
            throw error;
        }
    }
    public async list(search: string): Promise<Tags[]> {
        try {
            let whereClause: any = {};

            if (search) {
                whereClause.name = { [Op.like]: `%${search}%` };
            }

            return await Tags.findAll({
                where: whereClause,
                order: [["name", "ASC"]],
                attributes: ["id", "name"],
            });
        } catch (error: any) {
            console.error('Error in TagRepository.list:', error);
            throw error;
        }
    }

    public async create(data: any): Promise<Tags | any> {
        try {
            const tag = await Tags.create(data);
            return this.get(tag?.dataValues?.id);
        } catch (error: any) {
            console.error('Error in TagRepository.create:', error);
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
            console.error('Error in TagRepository.update:', error);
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
            console.error('Error in TagRepository.delete:', error);
            throw error;
        }
    }
}