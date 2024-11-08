import 'reflect-metadata';
import { AllowNull, BelongsToMany, Column, DataType, Length, Model, Table } from "sequelize-typescript";
import CheckList from './checklist';
import PlanCheckList from './plan.checklist';

@Table({ tableName: 'plans', paranoid: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] } } })

export default class Plan extends Model {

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

    @BelongsToMany(() => CheckList, () => PlanCheckList, 'plan_id', 'checklist_id')
    checklists!: CheckList[]
}
