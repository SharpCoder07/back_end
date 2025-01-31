import { Table, Column, ForeignKey, Model, DataType } from 'sequelize-typescript';
import User from './user';
import Role from './role';



@Table({ tableName: 'user_role', timestamps: false }) 
export class UserRole extends Model {
  @ForeignKey(() => User)
  @Column(DataType.INTEGER)
  user_id!: number | string;

  @ForeignKey(() => Role)
  @Column(DataType.INTEGER)
  role_id!: number | string;
}