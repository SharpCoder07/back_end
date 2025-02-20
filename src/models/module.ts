import { Model, DataType, Column, BelongsTo, ForeignKey, Table, HasMany, Unique, HasOne, Length, BelongsToMany } from 'sequelize-typescript';
import Permission from './permission';
import Role from './role';
import { RoleModulePermission } from './role.module.permission';
import { UserModulePermission } from './user.module.permission';

@Table({ tableName: 'modules', paranoid: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }} })
export class Module extends Model {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    })
    id!: number | string;

    @Unique
    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    name!: string;

    @ForeignKey(() => Module)
    @Column({
        type: DataType.INTEGER,
        allowNull: true,
        references: {
            model: 'modules',
            key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    parent_id!: number | string;

    @Column({
        type: DataType.ENUM('active', 'inactive'),
        allowNull: false,
        defaultValue: 'active'
    })
    status!: string;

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

    @BelongsToMany(() => Permission, { 
        through: () => RoleModulePermission,
        foreignKey: 'module_id', 
        otherKey: 'permission_id', 
        as: 'permissions', 
        timestamps: false 
    })
    public permissions!: Permission[];

    @BelongsToMany(() => Role, { 
        through: () => RoleModulePermission,
        foreignKey: 'module_id', 
        otherKey: 'role_id', 
        as: 'roles', 
        timestamps: false 
    })
    public roles!: Role[];

    // @BelongsToMany(() => Permission, { 
    //     through: () => UserModulePermission,
    //     foreignKey: 'module_id', 
    //     otherKey: 'permission_id', 
    //     as: 'user_permissions', 
    //     timestamps: false 
    // })
    // public user_permissions!: Permission[];

    @HasMany(() => RoleModulePermission)
    roleModulePermissions!: RoleModulePermission[];  
}