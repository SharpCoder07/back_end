import { Table, Column, ForeignKey, Model, DataType } from 'sequelize-typescript';
import Permission from './permission';
import { Module } from './module';
import User from './user';



@Table({ tableName: 'user_module_permission', timestamps: false }) 
export class UserModulePermission extends Model {
  @ForeignKey(() => User)
  @Column(DataType.INTEGER)
  user_id!: number | string;

  @ForeignKey(() => Permission)
  @Column(DataType.INTEGER)
  permission_id!: number | string;

  @ForeignKey(() => Module)
  @Column(DataType.INTEGER)
  module_id!: number | string;
}