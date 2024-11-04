import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Length, Model, Table } from "sequelize-typescript";
import Group from './group';

@Table({ tableName: 'checklists', paranoid: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] } } })

export default class CheckList extends Model {
    @AllowNull(false)
    @ForeignKey(() => Group)
    @Column({ type: DataType.INTEGER, field: "group_id" })
    group_id!: number;


    @Length({ max: 20 })
    @AllowNull(true)
    @Column({ type: DataType.STRING(20), field: "label" })
    label!: string;

    @AllowNull(false)
    @Length({ max: 60 })
    @Column({ type: DataType.STRING(60), field: "name" })
    name!: string;

    @AllowNull(true)
    @Length({ max: 255 })
    @Column({ type: DataType.STRING(255), field: "description" })
    description!: string;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('active', 'inactive'), field: "status",  defaultValue: 'active' })
    status!: string;
    
    @BelongsTo(() => Group)
    group!: Group
}
