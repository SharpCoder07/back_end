import 'reflect-metadata';
import { AllowNull, Column, DataType, Model, Table } from "sequelize-typescript";

@Table({ tableName: 'plan_checklists', timestamps: false })
export default class PlanCheckList extends Model {
    
    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "plan_id" })
    plan_id!: number

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "checklist_id" })
    checklist_id!: number
}
