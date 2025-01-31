import { BelongsTo, BelongsToMany, Column, DataType, HasMany, Length, Model, Table } from "sequelize-typescript";
import Permission from "./permission";
import User from "./user";
import {Module} from "./module";
import { RoleModulePermission } from "./role.module.permission";
import { UserRole } from "./user.role";

@Table({tableName: 'roles'})

export default class Role extends Model{
    @Length({ min: 3, max: 30 })
    @Column({type: DataType.STRING(60), allowNull: true, validate: {len: [3, 30]}, field: "label"})
    label?: string

    @Length({ min: 3, max: 30 })
    @Column({type: DataType.STRING(60), allowNull: false, field: "name"})
    name?: string

    @BelongsToMany(() => User, { 
        through: () => UserRole,
        foreignKey: 'role_id', 
        otherKey: 'user_id',
        as: 'users', 
        timestamps: false 
    })
    public users!: User[];

    @BelongsToMany(() => Module, { 
        through: () => RoleModulePermission,
        foreignKey: 'role_id', 
        otherKey: 'module_id', 
        as: 'modules', 
        timestamps: false 
    })
    public modules!: Module[];   

    @BelongsToMany(() => Permission, { 
        through: () => RoleModulePermission,
        foreignKey: 'role_id', 
        otherKey: 'permission_id', 
        as: 'permissions', 
        timestamps: false 
    })
    public permissions!: Permission[];
    
    @BelongsTo(() => Role, {
        foreignKey: 'parent_id',
        as: 'parent',
    })
    parent!: Role;

    @HasMany(() => Role, {
        foreignKey: 'parent_id',
        as: 'child',
    })
    child!: Role;
}
