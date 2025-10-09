import { AllowNull, BelongsTo, Column, DataType, Default, ForeignKey, Model, Table } from 'sequelize-typescript';
import { STATUS } from '../utils/enum.data';
import Customer from './customer';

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

  @AllowNull(true)
  @Column({ type: DataType.STRING(40), field: "gst_no" })
  gst_no?: string | null;

  @Default(STATUS.ACTIVE)
  @AllowNull(true)
  @Column({type: DataType.ENUM(... Object.values(STATUS)), field: "status"})
  status?:STATUS

  @BelongsTo(() => Customer, { onDelete: "no action", foreignKey: "customer_id" })
  customer!: Customer;
}