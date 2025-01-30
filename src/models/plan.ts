import 'reflect-metadata';
import { AllowNull, BelongsToMany, Column, DataType, Default, Length, Model, Table } from "sequelize-typescript";
import CheckList from './checklist';
import PlanCheckList from './plan.checklist';

@Table({ tableName: 'plans', paranoid: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] } } })

export default class Plan extends Model {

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

    @AllowNull(true)
    @Column({ type: DataType.STRING(20), field: "price" })
    price!: string;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, field: "level", defaultValue: 0 })
    level!: string;

    @AllowNull(true)
    @Column({ type: DataType.ENUM('monthly', '3 monthly', '6 monthly', 'yearly'), field: "duration" })
    duration!: string;

    @AllowNull(true)
    @Default(false)
    @Column({ type: DataType.BOOLEAN, field: "is_billing_cycle" })
    is_billing_cycle!: boolean;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('active', 'inactive'), field: "status",  defaultValue: 'active' })
    status!: string;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, field: "no_of_tickets", defaultValue: 0 })
    no_of_tickets!: number;

    @BelongsToMany(() => CheckList, () => PlanCheckList, 'plan_id', 'checklist_id')
    checklists!: CheckList[]
}
