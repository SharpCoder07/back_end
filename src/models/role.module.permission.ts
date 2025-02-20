import { Table, Column, ForeignKey, Model, DataType, BelongsTo } from 'sequelize-typescript';
import Role from './role';
import Permission from './permission';
import { Module } from './module';

@Table({ tableName: 'role_module_permission', timestamps: false, freezeTableName: true })
export class RoleModulePermission extends Model {
  @ForeignKey(() => Role)
  @Column(DataType.INTEGER)
  role_id!: number | string;

  @ForeignKey(() => Permission)
  @Column(DataType.INTEGER)
  permission_id!: number | string;

  @ForeignKey(() => Module)
  @Column(DataType.INTEGER)
  module_id!: number | string;

  @BelongsTo(() => Role)
  role!: Role;

  @BelongsTo(() => Module)
  module!: Module;

  @BelongsTo(() => Permission)
  permission!: Permission;
}