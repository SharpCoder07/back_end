import { BelongsTo, Column, DataType, Default, ForeignKey, Model, Table } from 'sequelize-typescript';
import {  DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';
import Company from './company';
import { STATUS } from '../utils/enum.data';

interface ShippingAddressAttributes {
  id: number;
  customer_id: number;
  address: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
  status: string;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({tableName: 'shipping_addresses'})
export default class ShippingAddress extends Model{
  @ForeignKey(() => Company)
  @Column({type: DataType.INTEGER, allowNull: false, field: "customer_id"})
  customer_id?:number

  @Column({type: DataType.STRING(255), allowNull: false, field: "address"})
  public address!: string;

  @Column({type: DataType.STRING(60), allowNull: false, field: "city"})
  public city!: string;

  @Column({type: DataType.STRING(60), allowNull: false, field: "state"})
  public state!: string;

  @Column({type: DataType.STRING(60), allowNull: false, field: "country"})
  public country!: string;

  @Column({type: DataType.STRING(10), allowNull: false, field: "zipcode"})
  public zipcode!: string;

  @Default(STATUS.INACTIVE)
  @Column({type: DataType.ENUM(... Object.values(STATUS)), allowNull: true, field: "status"})
  status?:STATUS

  @BelongsTo(() => Company, { onDelete: "no action", foreignKey: "customer_id" })
  company!: Company;
}