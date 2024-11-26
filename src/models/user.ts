import 'reflect-metadata';
import { AllowNull, BeforeSave, BelongsTo, Column, DataType, Default, ForeignKey, Length, Model, Table, BelongsToMany } from "sequelize-typescript";
import { Exclude } from "class-transformer";
import { STATUS } from "../utils/enum.data";
import Company from './company';
import { Task } from './task';

@Table({tableName: 'users', timestamps: true})
export default class User extends Model{
    @ForeignKey(() => Company)
    @Column({type: DataType.INTEGER, allowNull: false, field: "company_id"})
    company_id?:number

    @Length({ min: 3, max: 60 })
    @Column({type: DataType.STRING(60), allowNull: false, field: "name"})
    name?:string

    @Column({type: DataType.STRING(60), unique: true, field: "email"})
    email?:string

    @Length({ min: 10, max: 16 })
    @Column({type: DataType.STRING(16), unique: true, allowNull: false, field: "phone"})
    phone?:string

    @Column({type: DataType.STRING(200), allowNull: true, field: "avatar"})
    avatar?:string  

    @Exclude()
    @Column({type: DataType.STRING(100), allowNull: false, field: "password"})
    password?:string

    @Column({type: DataType.INTEGER(), allowNull: true, field: "otp"})
    otp?:string

    @Exclude()
    @Column({type: DataType.STRING(100), allowNull: true, field: "remember_token"})
    remember_token?:string    

    @Default(STATUS.INACTIVE)
    @Column({type: DataType.ENUM(... Object.values(STATUS)), allowNull: true, field: "status"})
    status?:STATUS

    @Exclude()
    @Column({type: DataType.STRING(100), allowNull: true, field: "verification_code"})
    verification_code?:string 

    @Default(false)
    @Column({type: DataType.BOOLEAN, field: "is_verified"})
    is_verified?:boolean

    @Column({type: DataType.DATE, allowNull: true, field: "verifiedAt"})
    verifiedAt?:Date

    @BelongsTo(() => Company, { onDelete: "no action", foreignKey: "company_id" })
    company!: Company;

    // @BelongsToMany(() => Task, { through: 'task_user', foreignKey: 'user_id', otherKey: 'task_id', as: 'tasks' })
    // public tasks!: Task[];
}
