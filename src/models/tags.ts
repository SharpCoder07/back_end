import { Table, Column, Model, DataType, AllowNull, Length } from 'sequelize-typescript';

@Table({ tableName: 'tags', paranoid: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] } } })
export class Tags extends Model<Tags> {

    @Length({ min: 1, max: 60 })
    @AllowNull(false)
    @Column({ type: DataType.STRING(60), field: "name", unique: true })
    name!: string;
}