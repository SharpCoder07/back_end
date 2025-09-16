import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, HasMany, Model, Table } from "sequelize-typescript";
import Customer from './customer';
import User from './user';
import Product from './product';
import Employee from './employee';
import TechVisit from './tech.visit';

@Table({ tableName: 'anonymous_tickets', paranoid: true, defaultScope: { attributes: { exclude: ['deletedAt'] } } })

export class AnonymousTicket extends Model {
    @AllowNull(false)
    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    id!: number;

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "ticket_no", unique: true })
    ticket_no!: number;

    @AllowNull(true)
    @ForeignKey(() => Product)
    @Column({ type: DataType.INTEGER, field: "product_id" })
    product_id!: number;

    @AllowNull(false)
    @ForeignKey(() => Customer)
    @Column({ type: DataType.INTEGER, field: "customer_id" })
    customer_id!: number;

    @AllowNull(true)
    @ForeignKey(() => Employee)
    @Column({ type: DataType.INTEGER, field: "contact_person_id" })
    contact_person_id!: number;

    @AllowNull(false)
    @Column({ type: DataType.STRING(60), field: "title" })
    title!: string;

    @AllowNull(false)
    @Column({ type: DataType.TEXT, field: "description" })
    description!: string;

    @AllowNull(true)
    @Column({ type: DataType.JSON, field: "document" })
    document?: string;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('open', 'closed', 'disputed', 'reopened', 'observation', 'archive', 'in-progress', 'escalated-to-oem'), field: "status", defaultValue: 'open' })
    status!: string;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('high', 'medium', 'low', 'urgent'), field: "priority", defaultValue: 'low' })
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

    @BelongsTo(() => Product, { as: 'product', foreignKey: 'product_id' })
    product!: Product

    @BelongsTo(() => Customer, { as: 'customer', foreignKey: 'customer_id' })
    customer!: Customer

    @BelongsTo(() => User, { as: 'assignedTo', foreignKey: 'assigned_to' })
    assignedTo!: User

    @BelongsTo(() => User, { as: 'assignedBy', foreignKey: 'assigned_by' })
    assignedBy!: User

    @BelongsTo(() => User, { as: 'createdBy', foreignKey: 'created_by' })
    createdBy!: User

    @HasMany(() => TechVisit, { as: 'techVisits', foreignKey: 'type_id' })
    techVisits!: TechVisit[]

}
