import { DataType, Model, Table, Column, ForeignKey, BelongsTo, AllowNull, BeforeCreate, HasMany, BeforeUpdate } from 'sequelize-typescript';
import User from './user';
import Product from './product';
import CallLogs from './call.logs';
import { toSentenceCase } from '../utils/sentence.case.format';
import { EntityTags } from './entity.tag';

@Table({
  tableName: 'profilings',
  paranoid: true, // Enables soft deletes
  defaultScope: {
    attributes: {
      exclude: ['updatedAt', 'deletedAt'] // Exclude timestamps by default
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
    allowNull: true
  })
  public name!: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: true
  })
  public email!: string;

  @AllowNull(true)
  @Column({ type: DataType.STRING(6) })
  country_code?: string;

  @AllowNull(true)
  @Column({
    type: DataType.STRING(14)
  })
  public phone?: string;

  @Column({
    type: DataType.STRING(14),
    allowNull: true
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

  @Column({  type: DataType.STRING(255) })
  public company?: string;

  @AllowNull(true)
  @Column({  type: DataType.STRING(20) })
  public company_type?: string;

  @AllowNull(true)
  @Column({type: DataType.STRING(100)})
  public department?: string;

  @AllowNull(true)
  @Column({ type: DataType.STRING(100)})
  public designation?: string;

  @AllowNull(false)
  @Column({ type: DataType.STRING(255), field: "industry_type" })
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

    @AllowNull(true)
    @Column({ type: DataType.STRING(255), field: 'linkedin_url', })
    linkedin_url!: string;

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
    allowNull: true,
    field: 'fv_assigned_to',
  })
  fv_assigned_to!: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
    field: 'fv_assigned_by',
  })
  fv_assigned_by!: number;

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

  @BelongsTo(() => User, { as: 'fvAssignedTo', foreignKey: 'fv_assigned_to' })
  fvAssignedTo!: User;

  @BelongsTo(() => User, { as: 'fvAssignedBy', foreignKey: 'fv_assigned_by' })
  fvAssignedBy!: User;

  @BelongsTo(() => User, { as: 'createdBy', foreignKey: 'created_by' })
  createdBy?: User;

   @HasMany(() => CallLogs, {
      foreignKey: 'type_id',
      scope: { type: 'profiling' },
      as: 'callLogs',
      constraints: false,
    })
    callLogs!: CallLogs[];

    @HasMany(() => EntityTags, { as: 'entityTags', foreignKey: 'entity_id',  scope: { entity_type: 'profiling' }, constraints: false, onDelete: "no action" })
    entityTags!: EntityTags[];

  @BeforeCreate
  static setCreatedBy(instance: Profiling, options: any) {
    if (options.userId) {
      instance.created_by = options.userId;
    }
  }

  @BeforeCreate
  @BeforeUpdate
  static formatFields(instance: Profiling) {
    if (instance.company) {
      instance.company = toSentenceCase(instance.company);
    }
    if (instance.name) {
      instance.name = toSentenceCase(instance.name);
    }
  }
}  