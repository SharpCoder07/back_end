import { Table, Column, ForeignKey, Model, DataType, BelongsTo } from 'sequelize-typescript';
import Role from './role';
import Permission from './permission';
import { Module } from './module';

@Table({ tableName: 'role_module_permission', timestamps: false, freezeTableName: true })
export class RoleModulePermission extends Model {
  @ForeignKey(() => Role)
  @Column({type: DataType.INTEGER, primaryKey: true} )
  role_id!: number | string;

  @ForeignKey(() => Permission)
  @Column({type: DataType.INTEGER, primaryKey: true} )
  permission_id!: number | string;

  @ForeignKey(() => Module)
  @Column({type: DataType.INTEGER, primaryKey: true} )
  module_id!: number | string;

  @BelongsTo(() => Role)
  role!: Role;

  @BelongsTo(() => Module)
  module!: Module;

  @BelongsTo(() => Permission)
  permission!: Permission;
}