import 'reflect-metadata';
import { BelongsTo, Column, DataType, Default, ForeignKey, Length, Model, Table, BelongsToMany, HasOne, HasMany, AllowNull } from "sequelize-typescript";
import { STATUS } from "../utils/enum.data";
import Company from './company';
import { Task } from './task';
import Role from './role';
import { UserModulePermission } from './user.module.permission';
import TaskUser from './task.user';
import { Module } from './module';
import { UserRole } from './user.role';
import Designation from './designation';
import Department from './department';
import Profile from './profile';
import { Lead } from './lead';
import { AnonymousTicket } from './anonymous.ticket';
import { ProductTicket } from './product.ticket';
import { SubscriptionTicket } from './subscription.ticket';
import CallLogs from './call.logs';
import Customer from './customer';
import CustomerProduct from './customer.product';
import FieldVisit from './field.visit';
import { Profiling } from './profiling';
import Reply from './reply';

@Table({ tableName: 'users', timestamps: true })
export default class User extends Model {
    @Column({
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    })
    id!: number;

    @ForeignKey(() => Company)
    @Column({ type: DataType.INTEGER, allowNull: false, field: "company_id" })
    company_id?: number

    @Length({ min: 3, max: 60 })
    @Column({ type: DataType.STRING(60), allowNull: false, field: "name" })
    name?: string

    @Length({ min: 3, max: 100 })
    @Column({ type: DataType.STRING(100), unique: true, field: "email" })
    email?: string

    @AllowNull(true)
    @Column({ type: DataType.STRING(6), allowNull: true, field: "country_code" })
    country_code?: string;

    @Length({ min: 10, max: 16 })
    @Column({ type: DataType.STRING(16), unique: true, allowNull: false, field: "phone" })
    phone?: string

    @Column({ type: DataType.STRING(200), allowNull: true, field: "avatar" })
    avatar?: string

    @Column({ type: DataType.STRING(100), allowNull: false, field: "password" })
    password?: string

    @Column({ type: DataType.INTEGER(), allowNull: true, field: "otp" })
    otp?: string

    @Column({ type: DataType.STRING(100), allowNull: true, field: "remember_token" })
    remember_token?: string

    @Default(STATUS.INACTIVE)
    @Column({ type: DataType.ENUM(...Object.values(STATUS)), allowNull: false, field: "status" })
    status?: STATUS

    @Column({ type: DataType.STRING(100), allowNull: true, field: "verification_code" })
    verification_code?: string

    @Default(false)
    @Column({ type: DataType.BOOLEAN, field: "is_verified" })
    is_verified?: boolean

    @Column({ type: DataType.DATE, allowNull: true, field: "verifiedAt" })
    verifiedAt?: Date

    @Column({ type: DataType.BOOLEAN, field: "is_super_admin" })
    is_super_admin?: boolean

    @ForeignKey(() => Department)
    @Column({ type: DataType.INTEGER, allowNull: true, field: "department_id" })
    department_id?: number

    @ForeignKey(() => Designation)
    @Column({ type: DataType.INTEGER, allowNull: true, field: "designation_id" })
    designation_id?: number

    @BelongsTo(() => Company, { onDelete: "NO ACTION", foreignKey: "company_id" })
    company!: Company;

    @BelongsTo(() => Department, { onDelete: "NO ACTION", foreignKey: "department_id" })
    department!: Department;

    @BelongsTo(() => Designation, { onDelete: "NO ACTION", foreignKey: "designation_id" })
    designation!: Designation;

    @HasOne(() => Profile, { onDelete: "CASCADE", foreignKey: "user_id", as: "profile" })
    profile!: Profile;

    // LEAD RELATIONSHIPS
    @HasMany(() => Lead, { foreignKey: "assigned_to", as: "assignor" })
    public assignor!: Lead[];

    @HasMany(() => Lead, { foreignKey: "assigned_by", as: "assignee" })
    public assignee!: Lead[];

    @BelongsToMany(() => Task, {
        through: () => TaskUser,
        foreignKey: 'user_id',
        otherKey: 'task_id',
        as: 'tasks'
    })
    public tasks!: Task[];

    @BelongsToMany(() => Role, {
        through: () => UserRole,
        foreignKey: 'user_id',
        otherKey: 'role_id',
        as: 'roles',
        timestamps: false
    })
    public roles?: Role[];

    @BelongsToMany(() => Module, {
        through: () => UserModulePermission,
        foreignKey: 'user_id',
        otherKey: 'module_id',
        as: 'modules',
        timestamps: false
    })
    public modules!: Module[];
}
