import { BelongsTo, Column, DataType, Default, ForeignKey, Model, Table } from 'sequelize-typescript';
import { DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';
import Company from './company';
import { STATUS } from '../utils/enum.data';

interface BillingAddressAttributes {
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

@Table({tableName: 'billing_addresses'})
export default class BillingAddress extends Model{
  @ForeignKey(() => Company)
  @Column({type: DataType.INTEGER, allowNull: false, field: "company_id"})
  company_id?:number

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

  @BelongsTo(() => Company, { onDelete: "no action", foreignKey: "company_id" })
  company!: Company;
}

// BillingAddress.init({
//   id: {
//     type: DataTypes.INTEGER,
//     autoIncrement: true,
//     primaryKey: true,
//   },
//   company_id: {
//     type: DataTypes.INTEGER,
//     allowNull: false,
//   },
//   address: {
//     type: DataTypes.STRING,
//     allowNull: false,
//   },
//   city: {
//     type: DataTypes.STRING,
//     allowNull: false,
//   },
//   state: {
//     type: DataTypes.STRING,
//     allowNull: false,
//   },
//   country: {
//     type: DataTypes.STRING,
//     allowNull: false,
//   },
//   zipcode: {
//     type: DataTypes.STRING,
//     allowNull: false,
//   },
//   status: {
//     type: DataTypes.ENUM('active', 'inactive'),
//     allowNull: false,
//     defaultValue: 'active',
//   },
//   createdAt: {
//     type: DataTypes.DATE,
//     allowNull: false,
//   },
//   updatedAt: {
//     type: DataTypes.DATE,
//     allowNull: false,
//   },
// }, {
//   sequelize,
//   modelName: 'BillingAddress',
//   tableName: 'billing_addresses',
//   timestamps: true,
//   paranoid: true,
// });
