import 'reflect-metadata';
import { AllowNull, BeforeSave, BelongsTo, Column, DataType, Default, ForeignKey, Length, Model, Table, BelongsToMany } from "sequelize-typescript";
import { Exclude, Expose } from "class-transformer";
import { STATUS } from "../utils/enum.data";
import Company from './company';
import { Task } from './task';
import Role from './role';
import Permission from './permission';
import { UserModulePermission } from './user.module.permission';
import TaskUser from './task.user';
import { Module } from './module';
import { UserRole } from './user.role';

@Table({tableName: 'users', timestamps: true})
export default class User extends Model{
    @Expose()
    @Column({
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    })
    id!: number; 
    
    @Expose()
    @ForeignKey(() => Company)
    @Column({type: DataType.INTEGER, allowNull: false, field: "company_id"})
    company_id?:number

    @Expose()
    @Length({ min: 3, max: 60 })
    @Column({type: DataType.STRING(60), allowNull: false, field: "name"})
    name?:string

    @Expose()
    @Column({type: DataType.STRING(60), unique: true, field: "email"})
    email?:string

    @Expose()
    @Length({ min: 10, max: 16 })
    @Column({type: DataType.STRING(16), unique: true, allowNull: false, field: "phone"})
    phone?:string

    @Expose()
    @Column({type: DataType.STRING(200), allowNull: true, field: "avatar"})
    avatar?:string  

    @Exclude()
    @Column({type: DataType.STRING(100), allowNull: false, field: "password"})
    password?:string

    @Exclude()
    @Column({type: DataType.INTEGER(), allowNull: true, field: "otp"})
    otp?:string

    @Exclude()
    @Column({type: DataType.STRING(100), allowNull: true, field: "remember_token"})
    remember_token?:string    

    @Expose()
    @Default(STATUS.INACTIVE)
    @Column({type: DataType.ENUM(... Object.values(STATUS)), allowNull: true, field: "status"})
    status?:STATUS

    @Exclude()
    @Column({type: DataType.STRING(100), allowNull: true, field: "verification_code"})
    verification_code?:string 

    @Expose()
    @Default(false)
    @Column({type: DataType.BOOLEAN, field: "is_verified"})
    is_verified?:boolean

    @Exclude()
    @Column({type: DataType.DATE, allowNull: true, field: "verifiedAt"})
    verifiedAt?:Date

    @Expose()
    @BelongsTo(() => Company, { onDelete: "NO ACTION", foreignKey: "company_id" })
    company!: Company;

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

    @BelongsToMany(() => Permission, { 
        through: () => UserModulePermission,
        foreignKey: 'user_id', 
        otherKey: 'permission_id', 
        as: 'permissions', 
        timestamps: false 
    })
    public permissions!: Permission[];

    @BelongsToMany(() => Module, { 
        through: () => UserModulePermission,
        foreignKey: 'user_id', 
        otherKey: 'module_id', 
        as: 'modules', 
        timestamps: false 
    })
    public modules!: Module[];
}
