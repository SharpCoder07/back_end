import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany, BelongsToMany, AllowNull, Length } from 'sequelize-typescript';

@Table({ tableName: 'tags', paranoid: true, defaultScope: { attributes: { exclude: ['updatedAt', 'deletedAt'] } } })
export class Tags extends Model<Tags> {

    @Length({ min: 1, max: 60 })
    @AllowNull(false)
    @Column({ type: DataType.STRING(60), field: "name", unique: true })
    name!: string;
}