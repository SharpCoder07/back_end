import 'reflect-metadata';
import {BelongsTo, BelongsToMany, Column, DataType, Default, ForeignKey, HasMany, Length, Model, Table } from "sequelize-typescript";
import { Module } from './module';
import User from './user';
import Role from './role';
import { RoleModulePermission } from './role.module.permission';

@Table({tableName: 'permissions', timestamps: true})
export default class Permission extends Model{
    @Length({ min: 3, max: 60 })
    @Column({type: DataType.STRING, allowNull: false, field: "name"})
    name?: string

    @BelongsTo(() => Module, {
        foreignKey: 'parent_id',
        as: 'parent',
    })
    parent!: Module;

    @HasMany(() => Module, {
        foreignKey: 'parent_id',
        as: 'child',
    })
    child!: Module;

    @BelongsToMany(() => Role, { 
        through: () => RoleModulePermission,
        foreignKey: 'permission_id', 
        otherKey: 'role_id', 
        as: 'roles', 
        timestamps: false
    })
    public roles!: Role[];

    @BelongsToMany(() => Module, { 
        through: () => RoleModulePermission,
        foreignKey: 'permission_id', 
        otherKey: 'module_id', 
        as: 'modules', 
        timestamps: false 
    })
    public modules!: Module[]; 
}
