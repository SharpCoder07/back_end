import { Model, Table } from 'sequelize-typescript';
import {  DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface ShippingAddressAttributes {
  id: number;
  company_id: number;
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
  public id!: number;
  public company_id!: number;
  public address!: string;
  public city!: string;
  public state!: string;
  public country!: string;
  public zipcode!: string;
  public status!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}