// // src/models/Profiling.ts
// import {  DataTypes, Model } from 'sequelize';

// import sequelize from '../config/database'; // Make sure this import points to your configured Sequelize instance

// class Profiling extends Model {
//   public id!: number;
//   public name!: string;
//   public email!: string;
//   public phone_no?: string;
//   public mobile_no!: string;
//   public address?: string;
//   public city?: string;
//   public state?: string;
//   public country?: string;
//   public company?: string;
//   public department?: string;
//   public designation?: string;
//   public source?: string;
//   public product_name?: string;
//   public assigned_to?: number;
//   public assigned_by?: number;
//   public zipcode?: string;

//   public readonly created_at!: Date;
//   public readonly updated_at!: Date;
//   status!: string;
// }

// Profiling.init(
//   {
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true
//     },
//     name: {
//       type: DataTypes.STRING(50),
//       allowNull: false
//     },
//     email: {
//       type: DataTypes.STRING(255),
//       allowNull: false
//     },
//     phone_no: {
//       type: DataTypes.STRING(14)
//     },
//     mobile_no: {
//       type: DataTypes.STRING(14),
//       allowNull: false
//     },
//     address: {
//       type: DataTypes.STRING(255)
//     },
//     city: {
//       type: DataTypes.STRING(50)
//     },
//     state: {
//       type: DataTypes.STRING(50)
//     },
//     country: {
//       type: DataTypes.STRING(50)
//     },
//     company: {
//       type: DataTypes.STRING(255)
//     },
//     department: {
//       type: DataTypes.STRING(255)
//     },
//     designation: {
//       type: DataTypes.STRING(255)
//     },
//     source: {
//       type: DataTypes.STRING(100)
//     },
//     status: {
//       type: DataTypes.ENUM('pending', 'verified'),
//       allowNull: false,
//       defaultValue: 'pending'
//     },
//     product_name: {
//       type: DataTypes.STRING(100),
//       allowNull:true
//     },
//     assigned_to: {
//       type: DataTypes.INTEGER
//     },
//     assigned_by: {
//       type: DataTypes.INTEGER
//     },
//     zipcode: {
//       type: DataTypes.STRING(10)
//     },
//     created_at: {
//       allowNull: false,
//       type: DataTypes.DATE
//     },
//     updated_at: {
//       allowNull: true,
//       type: DataTypes.DATE
//     }
//   },
//   {
//     sequelize,
//     tableName: 'profilings',
//     timestamps: true,
//     createdAt: 'created_at',
//     updatedAt: 'updated_at',
//     deletedAt: 'deleted_at',
//     paranoid: true
//   },
// );

// export default Profiling;

import { DataType, Model, Table, Column, ForeignKey, BelongsTo, AllowNull, BeforeCreate } from 'sequelize-typescript';
import User from './user';
import Product from './product';

@Table({
  tableName: 'profilings',
  paranoid: true, // Enables soft deletes
  defaultScope: {
    attributes: {
      exclude: ['createdAt', 'updatedAt', 'deletedAt', 'assigned_to', 'assigned_by'] // Exclude timestamps by default
    }
  }
})
export class Profiling extends Model<Profiling> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true
  })
  public id!: number;

  @ForeignKey(() => Product)
  @Column({
    type: DataType.INTEGER,
    allowNull: true
  })
  public product_id?: number;

  @Column({
    type: DataType.STRING(50),
    allowNull: false
  })
  public name!: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false
  })
  public email!: string;

  @Column({
    type: DataType.STRING(14)
  })
  public phone?: string;

  @Column({
    type: DataType.STRING(14),
    allowNull: false
  })
  public mobile_no!: string;

  @Column({
    type: DataType.STRING(255)
  })
  public address?: string;

  @Column({
    type: DataType.STRING(50)
  })
  public city?: string;

  @Column({
    type: DataType.STRING(50)
  })
  public state?: string;

  @Column({
    type: DataType.STRING(50)
  })
  public country?: string;

  @Column({
    type: DataType.STRING(255)
  })
  public company?: string;

  @Column({
    type: DataType.STRING(255)
  })
  public department?: string;

  @Column({
    type: DataType.STRING(255)
  })
  public designation?: string;

  @AllowNull(true)
  @Column({ type: DataType.STRING(255), field: "specify_other" })
  specify_other!: string;

  @AllowNull(false)
  @Column({ type: DataType.ENUM('agriculture', 'automotive', 'banking', 'construction', 'consulting', 'education', 'energy', 'finance', 'government', 'healthcare', 'hospitality', 'manufacturing', 'media', 'retail', 'research', 'staffing-and-recruiting', 'information-technology', 'transportation', 'other'), field: "industry_type" })
  industry_type!: string;

  @AllowNull(true)
  @Column({ type: DataType.STRING(255), field: "employee_count" })
  employee_count!: string;

  @Column({
    type: DataType.STRING(100)
  })
  public source?: string;

  @Column({
    type: DataType.ENUM('pending', 'verified', 'convert', 'unverified'),
    allowNull: false,
    defaultValue: 'pending'
  })
  public status!: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: true
  })
  public assigned_to?: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: true
  })
  public assigned_by?: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: true
  })
  public created_by?: number



  @Column({
    type: DataType.STRING(10)
  })
  public zipcode?: string;

  @BelongsTo(() => Product, { as: 'product', foreignKey: 'product_id' })
  product?: Product;

  @BelongsTo(() => User, { as: 'assignedTo', foreignKey: 'assigned_to' })
  assignedTo?: User;

  @BelongsTo(() => User, { as: 'assignedBy', foreignKey: 'assigned_by' })
  assignedBy?: User;

  @BelongsTo(() => User, { as: 'createdBy', foreignKey: 'created_by' })
  createdBy?: User;

  @BeforeCreate
  static setCreatedBy(instance: Profiling, options: any) {
    if (options.userId) {
      instance.created_by = options.userId;
    }
  }
}  