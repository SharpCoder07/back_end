import { Column, DataType, Default, HasMany, Model, Table } from 'sequelize-typescript';
import User from './user';
import { DECISION } from '../utils/enum.data';
import { Expose } from 'class-transformer';

@Table({tableName: 'companies', defaultScope: {attributes: {exclude: ['createdAt', 'updatedAt', 'updatedAt']}}})
export default class Company extends Model {
  @Expose()
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  })
  id!: number; 

  @Column({type: DataType.STRING(250), field: "name"})
  public name!: string;

  @Column({type: DataType.STRING(40), field: "gst_no"})
  public gst_no!: string | null;

  @Column({type: DataType.STRING(14), field: "phone"})
  public phone!: string;

  @Column({type: DataType.STRING(100), field: "website"})
  public website!: string | null;

  @Column({type: DataType.STRING(50), field: "groups"})
  public groups!: string | null;

  @Column({type: DataType.STRING(10), field: "currency"})
  public currency!: string;

  @Column({type: DataType.STRING(250), field: "address"})
  public address!: string;

  @Column({type: DataType.STRING(60), field: "city"})
  public city!: string;

  @Column({type: DataType.STRING(60), field: "state"})
  public state!: string;

  @Column({type: DataType.STRING(10), field: "zipCode"})
  public zipCode!: string;

  @Column({type: DataType.STRING(60), field: "country"})
  public country!: string;

  @Default(DECISION.NO)
  @Column({type: DataType.ENUM(... Object.values(DECISION)), allowNull: false, field: "is_admin_company"})
  is_admin_company?:DECISION

  @HasMany(() => User, { onDelete: "NO ACTION", foreignKey: "company_id" })
  users!: User[];

  // @HasMany(() => BillingAddress, { onDelete: "no action", foreignKey: "company_id" })
  // billingaddresses!: BillingAddress[];
  
  // @HasMany(() => ShippingAddress, { onDelete: "no action", foreignKey: "company_id" })
  // shippingaddresses!: ShippingAddress[];
}
