import 'reflect-metadata';
import {BelongsTo, BelongsToMany, Column, DataType, Default, ForeignKey, Length, Model, Table } from "sequelize-typescript";
import { Module } from './module';
import User from './user';
import Role from './role';

@Table({tableName: 'permissions', timestamps: true})
export default class Permission extends Model{
    @ForeignKey(() => Module)
    @Column({type: DataType.STRING, allowNull: false, field: "module"})
    module?: string

    @Length({ min: 3, max: 60 })
    @Column({type: DataType.STRING(60), allowNull: false, field: "name"})
    name?: string

    @BelongsToMany(() => User, { through: 'user_permission', foreignKey: 'permission_id', otherKey: 'user_id', as: 'users', timestamps: false })
    public users!: User[];

    @BelongsToMany(() => Role, { through: 'role_permission', foreignKey: 'permission_id', otherKey: 'role_id', as: 'roles', timestamps: false })
    public roles!: Role[];

    @BelongsTo(() => Module, { foreignKey: 'module' })
    public moduleData!: Module; 
}
