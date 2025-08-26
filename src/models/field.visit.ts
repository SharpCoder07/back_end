import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany, BeforeCreate, BeforeUpdate } from "sequelize-typescript";
import User from "./user";
import Customer from "./customer";
import VisitExpense from "./visit.expense";
import { toSentenceCase } from "../utils/sentence.case.format";

@Table({ tableName: "field_visits", paranoid: true, defaultScope: { attributes: { exclude: ["updatedAt", "deletedAt"] } } })

export default class FieldVisit extends Model {
    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    id!: number;

    @ForeignKey(() => Customer)
    @Column({ type: DataType.INTEGER, allowNull: false, field: "customer_id" })
    customer_id!: number;

    @Column({ type: DataType.DATE, allowNull: false, field: "visit_date" })
    visit_date!: Date;

    @Column({ type: DataType.STRING(255), allowNull: false, field: "origin" })
    origin!: string;

    @Column({ type: DataType.STRING(255), allowNull: false, field: "destination" })
    destination!: string;

    @Column({ type: DataType.STRING(50), allowNull: true, field: "purpose" })
    purpose!: string;

    @Column({ type: DataType.ENUM('in-progress', 'cancelled', 'not-available', 'meeting-done', 'lead-generated'), allowNull: true, field: "status", defaultValue: 'in-progress' })
    status!: string;

    @Column({ type: DataType.STRING(255), allowNull: true, field: "remarks" })
    remarks!: string;

    @Column({ type: DataType.STRING(50), allowNull: true, field: "contact_person_name" })
    contact_person_name!: string;

    @Column({ type: DataType.STRING(6), allowNull: true, field: "country_code" })
    country_code?: string;

    @Column({ type: DataType.STRING(14), allowNull: true, field: "contact_person_number" })
    contact_person_number!: string;

    @Column({ type: DataType.STRING(255), allowNull: true, field: "contact_person_email" })
    contact_person_email!: string;

    @Column({ type: DataType.STRING(255), allowNull: true, field: "image" })
    image!: string;

    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER, allowNull: false, field: "created_by" })
    created_by!: number;

    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER, allowNull: true, field: "updated_by" })
    updated_by!: number;

    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER, allowNull: true, field: "assigned_to" })
    assigned_to!: number;

    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER, allowNull: true, field: "coworker_id" })
    coworker_id!: number;

    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER, allowNull: true, field: "assigned_by" })
    assigned_by!: number;

    @BelongsTo(() => Customer)
    customer!: Customer

    @BelongsTo(() => User, { foreignKey: "created_by", as: "createdBy" })
    createdBy!: User

    @BelongsTo(() => User, { foreignKey: "updated_by", as: "updatedBy" })
    updatedBy!: User

    @BelongsTo(() => User, { foreignKey: "assigned_to", as: "assignedTo" })
    assignedTo!: User

    @BelongsTo(() => User, { foreignKey: "coworker_id", as: "coworker" })
    coworker!: User

    @BelongsTo(() => User, { foreignKey: "assigned_by", as: "assignedBy" })
    assignedBy!: User

    @HasMany(() => VisitExpense, { foreignKey: "type_id", as: "visitExpenses", scope: { type: "fieldVisit" }, constraints: false })
    visitExpenses!: VisitExpense[]

    @BeforeCreate
    @BeforeUpdate
    static formatFields(instance: FieldVisit) {
        if (instance.contact_person_name) {
            instance.contact_person_name = toSentenceCase(instance.contact_person_name);
        }
    }

}