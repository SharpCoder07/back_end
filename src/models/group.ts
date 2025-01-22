import 'reflect-metadata';
import { AllowNull, Column, DataType, HasMany, Length, Model, Table } from "sequelize-typescript";
import CheckList from './checklist';

@Table({ tableName: 'groups', paranoid: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] } } })
export default class Group extends Model {
    @Length({ max: 100 })
    @AllowNull(true)
    @Column({ type: DataType.STRING(100), field: "label" })
    label!: string;

    @AllowNull(false)
    @Length({ max: 100 })
    @Column({ type: DataType.STRING(100), field: "name" })
    name!: string;

    @AllowNull(true)
    @Length({ max: 255 })
    @Column({ type: DataType.STRING(255), field: "description" })
    description!: string;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('active', 'inactive'), field: "status",  defaultValue: 'active' })
    status!: string;

    @HasMany(() => CheckList)
    checklists!: CheckList[];
}
