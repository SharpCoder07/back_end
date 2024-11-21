import { BelongsTo, Column, DataType, Default, ForeignKey, Model, Table } from 'sequelize-typescript';
import { STATUS } from '../utils/enum.data';
import Customer from './customer';

interface BillingAddressAttributes {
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

@Table({tableName: 'billing_addresses'})
export default class BillingAddress extends Model{
  @ForeignKey(() => Customer)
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

  @BelongsTo(() => Customer, { onDelete: "no action", foreignKey: "customer_id" })
  company!: Customer;
}