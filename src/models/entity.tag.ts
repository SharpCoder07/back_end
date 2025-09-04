import { Table, Column, Model, DataType, AllowNull, Length } from 'sequelize-typescript';

@Table({ tableName: 'entity_tags', paranoid: true, defaultScope: { attributes: { exclude: ['updatedAt', 'deletedAt'] } } })
export class EntityTags extends Model<EntityTags> {

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "tag_id", })
    tag_id!: number;

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "entity_id", })
    entity_id!: number;

    @AllowNull(false)
    @Column({ type: DataType.STRING(60), field: "entity_type", })
    entity_type!: string;
}