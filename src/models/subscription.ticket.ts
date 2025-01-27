import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import Plan from './plan';
import Customer from './customer';
import CheckList from './checklist';
import Employee from './employee';
import User from './user';
import Subscription from './subscription';

@Table({ tableName: 'subscription_tickets', paranoid: true, defaultScope: { attributes: { exclude: [ 'assigned_by', 'plan_id', 'employee_id', 'customer_id', 'checklist_id', 'createdAt', 'updatedAt', 'deletedAt'] } } })

export class SubscriptionTicket extends Model {
    @AllowNull(false)
    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    id!: number;

    @AllowNull(false)
    @ForeignKey(() => Plan)
    @Column({ type: DataType.INTEGER, field: "plan_id" })
    plan_id!: number;

    @AllowNull(false)
    @ForeignKey(() => Customer)
    @Column({ type: DataType.INTEGER, field: "customer_id" })
    customer_id!: number;

    @AllowNull(false)
    @ForeignKey(() => CheckList)
    @Column({ type: DataType.INTEGER, field: "checklist_id" })
    checklist_id!: string;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, field: "employee_id" })
    employee_id!: string;

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "ticket_no", unique: true })
    ticket_no!: number;

    @AllowNull(false)
    @Column({ type: DataType.STRING(60), field: "title" })
    title!: string;

    @AllowNull(false)
    @Column({ type: DataType.STRING(255), field: "description" })
    description!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(255), field: "document" })
    document!: string;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('open', 'closed', 'disputed', 'reopened'), field: "status",  defaultValue: 'open' })
    status!: string;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('high', 'medium', 'low', 'urgent'), field: "priority",  defaultValue: 'low' })
    priority!: string;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, field: "assigned_to", defaultValue: null })
    assigned_to!: number;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, field: "assigned_by", defaultValue: null })
    assigned_by!: number;

    @AllowNull(false)
    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER, field: "created_by" })
    created_by!: number;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('employee', 'customer', 'user'), field: "creator", defaultValue: 'user' })
    creator!: string;

    @AllowNull(false)
    @ForeignKey(() => Subscription)
    @Column({ type: DataType.INTEGER, field: "subscription_id" })
    subscription_id!: number;

    @BelongsTo(() => Plan, { foreignKey: 'plan_id' })
    plan!: Plan[]

    @BelongsTo(() => Customer , { foreignKey: 'customer_id' })
    customer!: Customer[]

    @BelongsTo(() => Employee, { foreignKey: 'employee_id' })
    employee!: Employee[]

    @BelongsTo(() => CheckList, { foreignKey: 'checklist_id' })
    checkList!: CheckList

    @BelongsTo(() => User, { foreignKey: 'assigned_to' })
    assignedTo!: User

    @BelongsTo(() => User, { foreignKey: 'assigned_by' })
    assignedBy!: User

    @BelongsTo(() => User, { foreignKey: 'created_by' })
    createdBy!: User

    @BelongsTo(() => Subscription, { foreignKey: 'subscription_id' })
    subscription!: Subscription

}
