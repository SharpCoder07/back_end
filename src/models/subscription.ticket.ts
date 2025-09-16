import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, HasMany, Model, Table } from "sequelize-typescript";
import CheckList from './checklist';
import Employee from './employee';
import User from './user';
import Subscription from './subscription';
import TechVisit from './tech.visit';

@Table({ tableName: 'subscription_tickets', paranoid: true, defaultScope: { attributes: { exclude: ['deletedAt'] } } })

export class SubscriptionTicket extends Model {
    @AllowNull(false)
    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    id!: number | string;

    @AllowNull(false)
    @ForeignKey(() => CheckList)
    @Column({ type: DataType.INTEGER, field: "checklist_id" })
    checklist_id!: string | number;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, field: "employee_id" })
    employee_id!: string | number;

    @AllowNull(true)
    @ForeignKey(() => Employee)
    @Column({ type: DataType.INTEGER, field: "contact_person_id" })
    contact_person_id!: number;

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "ticket_no", unique: true })
    ticket_no!: number;

    @AllowNull(false)
    @Column({ type: DataType.STRING(60), field: "title" })
    title!: string;

    @AllowNull(false)
    @Column({ type: DataType.TEXT, field: "description" })
    description!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(255), field: "document" })
    document!: string;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('open', 'closed', 'disputed', 'reopened', 'observation', 'archive', 'in-progress', 'escalated-to-oem'), field: "status", defaultValue: 'open' })
    status!: string;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('high', 'medium', 'low', 'urgent'), field: "priority", defaultValue: 'low' })
    priority!: string;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, field: "assigned_to", defaultValue: null })
    assigned_to!: number | string;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, field: "assigned_by", defaultValue: null })
    assigned_by!: number | string;

    @AllowNull(false)
    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER, field: "created_by" })
    created_by!: number | string;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('employee', 'customer', 'user'), field: "creator", defaultValue: 'user' })
    creator!: string;

    @AllowNull(false)
    @ForeignKey(() => Subscription)
    @Column({ type: DataType.INTEGER, field: "subscription_id" })
    subscription_id!: number | string;

    @BelongsTo(() => Employee, { foreignKey: 'employee_id' })
    employee!: Employee[]

    @BelongsTo(() => CheckList, { as: 'checklist', foreignKey: 'checklist_id' })
    checkList!: CheckList

    @BelongsTo(() => User, { as: 'assignedTo', foreignKey: 'assigned_to' })
    assignedTo!: User

    @BelongsTo(() => User, { as: 'assignedBy', foreignKey: 'assigned_by' })
    assignedBy!: User

    @BelongsTo(() => User, { as: 'createdBy', foreignKey: 'created_by' })
    createdBy!: User

    @BelongsTo(() => Subscription, { as: 'subscription', foreignKey: 'subscription_id' })
    subscription!: Subscription

    @HasMany(() => TechVisit, { as: 'techVisits', foreignKey: 'type_id' })
    techVisits!: TechVisit[]

}
