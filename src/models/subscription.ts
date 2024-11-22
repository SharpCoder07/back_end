import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import Plan from './plan';
import Company from './company';
@Table({ tableName: 'subscriptions', paranoid: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] } } })

export default class Subscription extends Model {
    @AllowNull(false)
    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    id!: number;

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "customer_id" })
    customer_id!: number;

    @AllowNull(false)
    @ForeignKey(() => Plan)
    @Column({ type: DataType.INTEGER, field: "plan_id" })
    plan_id!: number;

    @AllowNull(false)
    @Column({ type: DataType.DATE, field: "start_date" })
    start_date!: Date;

    @AllowNull(false)
    @Column({ type: DataType.DATE, field: "end_date" })
    end_date!: Date;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('active', 'inactive'), field: "status",  defaultValue: 'active' })
    status!: string;

    @BelongsTo(() => Plan)
    plan!: Plan[]

    // @BelongsTo(() => Company)
    // company!: Company[]
}
