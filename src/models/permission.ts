import 'reflect-metadata';
import {BelongsTo, BelongsToMany, Column, DataType, Default, ForeignKey, HasMany, Length, Model, Table, Unique } from "sequelize-typescript";
import { Module } from './module';
import User from './user';
import Role from './role';
import { RoleModulePermission } from './role.module.permission';
import { UserModulePermission } from './user.module.permission';

@Table({tableName: 'permissions', timestamps: true})
export default class Permission extends Model{
    @Length({ min: 3, max: 60 })
    @Unique
    @Column({type: DataType.STRING, allowNull: false, field: "name"})
    name?: string

    @BelongsTo(() => Permission, {
        foreignKey: 'parent_id',
        as: 'parent',
    })
    parent!: Permission;

    @HasMany(() => Permission, {
        foreignKey: 'parent_id',
        as: 'child',
    })
    child!: Permission;

    @BelongsToMany(() => Module, { 
        through: () => RoleModulePermission,
        foreignKey: 'permission_id', 
        otherKey: 'module_id', 
        as: 'modules', 
        timestamps: false 
    })
    public modules!: Module[]; 

    // @BelongsToMany(() => Module, { 
    //     through: () => UserModulePermission,
    //     foreignKey: 'permission_id', 
    //     otherKey: 'module_id', 
    //     as: 'user_modules', 
    //     timestamps: false 
    // })
    // public user_modules!: Module[]; 

    @HasMany(() => RoleModulePermission)
    roleModulePermissions!: RoleModulePermission[];  
}
