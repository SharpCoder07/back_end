import { EntityTags } from "../models/entity.tag";
import { Tags } from "../models/tags";
import { BaseRepository } from "./base.repository";

export class EntityTagRepository extends BaseRepository<EntityTags> {
    constructor() {
        super();
    }

    public async getAll(attributes?: string[]): Promise<EntityTags[] | any> {
        try {
            return await EntityTags.findAll({ attributes });
        } catch (error) {
            console.error("Error in EntityTagRepository.getAll:", error);
            throw error;
        }
    }

    public async get(id: number, options?: { attributes?: string[] }) {
        try {
            return await EntityTags.findByPk(id, options);
        } catch (error) {
            console.error("Error in EntityTagRepository.get:", error);
            throw error;
        }
    }

    public async create(data: any): Promise<EntityTags | any> {
        try {
            return await EntityTags.create(data);
        } catch (error) {
            console.error("Error in EntityTagRepository.create:", error);
            throw error;
        }
    }

    public async update(id: number, data: any): Promise<EntityTags | any> {
        try {
            const entityTag = await EntityTags.findByPk(id);
            if (!entityTag) {
                throw new Error('Entity tag not found');
            }
            return await entityTag.update(data);
        } catch (error) {
            console.error("Error in EntityTagRepository.update:", error);
            throw error;
        }
    }

    public async delete(id: number): Promise<boolean | any> {
        try {
            const entityTag = await EntityTags.findByPk(id);
            if (!entityTag) {
                return false;
            }
            return await entityTag.destroy();
        } catch (error) {
            console.error("Error in EntityTagRepository.delete:", error);
            throw error;
        }
    }

    public async bulkCreate(data: any[]): Promise<EntityTags[] | any> {
        try {
            return await EntityTags.bulkCreate(data, { ignoreDuplicates: true, returning: true });
        } catch (error) {
            console.error("Error in EntityTagRepository.bulkCreate:", error);
            throw error;
        }
    }

    public async deleteByEntityId(entityId: number, entityType: string): Promise<number | any> {
        try {
            return await EntityTags.destroy({ where: { entity_id: entityId, entity_type: entityType } });
        } catch (error) {
            console.error("Error in EntityTagRepository.deleteByEntityId:", error);
            throw error;
        }
    }

    public async list(data: any): Promise<EntityTags[] | any> {
        try {
            let whereClause: any = {};
            if (data.entity_id) {
                whereClause.entity_id = data.entity_id;
            }
            if (data.entity_type) {
                whereClause.entity_type = data.entity_type;
            }
            return await EntityTags.findAll({
                where: whereClause,
                attributes: ['id'],
                include: [
                    {
                        model: Tags,
                        as: 'tags',
                        attributes: ['id', 'name']
                    }
                ]
            });
        } catch (error) {
            console.error("Error in EntityTagRepository.list:", error);
            throw error;
        }
    }
}