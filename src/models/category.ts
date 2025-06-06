import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, Model, Table } from "sequelize-typescript";

@Table({ tableName: 'categories', paranoid: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] } } })
export default class Category extends Model {
    @AllowNull(false)
    @Column({ type: DataType.STRING(50), field: "name" })
    name!: string;

    @AllowNull(false)
    @Column({ type: DataType.STRING(255), field: "description" })
    description!: number;

    @AllowNull(false)
    @Column({  type: DataType.ENUM('active', 'inactive'),  field: 'status',  defaultValue: 'active'})
    status!: string;

    @AllowNull(false)
    @Column({  type: DataType.ENUM('regular', 'subscription'),  field: 'type',  defaultValue: 'regular'})
    type!: string;

    @AllowNull(true)
    @Column({  type: DataType.STRING(60),  field: 'slug'})
    slug!: string;

    @AllowNull(true)
    @Column({  type: DataType.STRING(200),  field: 'image'})
    image!: string;

}