import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Length, Model, Table, BelongsToMany } from "sequelize-typescript";
import Group from './group';
import Plan from './plan';
import PlanCheckList from './plan.checklist';

@Table({ tableName: 'checklists', paranoid: true, defaultScope: { attributes: { exclude: ['group_id', 'createdAt', 'updatedAt', 'deletedAt'] } } })

export default class CheckList extends Model {
    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    id!: number;

    @AllowNull(false)
    @ForeignKey(() => Group)
    @Column({ type: DataType.INTEGER, field: "group_id" })
    group_id!: number;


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
    
    @BelongsTo(() => Group)
    group!: Group

    @BelongsToMany(() => Plan, () => PlanCheckList, 'checklist_id', 'plan_id')
    plans!: Plan[]
}
