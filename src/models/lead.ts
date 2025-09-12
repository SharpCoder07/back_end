import { AllowNull, BeforeCreate, BeforeUpdate, BelongsTo, BelongsToMany, Column, DataType, ForeignKey, HasMany, IsUrl, Model, Table } from "sequelize-typescript";
import User from "./user";
import Product from "./product";
import CallLogs from "./call.logs";
import { LeadProduct } from "./lead.product";
import { toSentenceCase } from '../utils/sentence.case.format';
import { EntityTags } from "./entity.tag";
@Table({
  tableName: 'leads', paranoid: true, defaultScope: { attributes: { exclude: ['updatedAt', 'deletedAt'] } }
})
export class Lead extends Model<Lead> {
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true, })
  id!: number;

  @AllowNull(true)
  @ForeignKey(() => Product)
  @Column({
    type: DataType.INTEGER,
    field: 'product_id',
  })
  product_id!: number;

  @AllowNull(false)
  @Column({
    type: DataType.STRING(60),
    field: 'name',
  })
  name!: string;

  @Column({
    type: DataType.STRING(60),
    field: 'company',
  })
  company!: string;

  @AllowNull(true)
  @Column({
    type: DataType.STRING(20),
    field: 'company_type',
  })
  company_type!: string;

  @AllowNull(false)
  @Column({
    type: DataType.STRING(60),
    field: 'email',
  })
  email!: string;

  @AllowNull(true)
  @Column({ type: DataType.STRING(6) })
  country_code?: string;

  @AllowNull(true)
  @Column({
    type: DataType.STRING(18),
    field: 'phone',
  })
  phone!: string;

  @Column({
    type: DataType.STRING(60),
    field: 'designation',
  })
  designation!: string;

  @Column({
    type: DataType.STRING(60),
    field: 'department',
  })
  department!: string;

  @Column({
    type: DataType.STRING(60),
    field: 'website',
  })
  website!: string;

  @Column({
    type: DataType.STRING(60),
    field: 'address',
  })
  address!: string;

  @Column({
    type: DataType.STRING(60),
    field: 'zipcode',
  })
  zipcode!: string;

  @Column({
    type: DataType.STRING(60),
    field: 'city',
  })
  city!: string;

  @Column({
    type: DataType.STRING(60),
    field: 'state',
  })
  state!: string;

  @Column({
    type: DataType.STRING(60),
    field: 'country',
  })
  country!: string;

  @Column({
    type: DataType.STRING(60),
    field: 'value',
  })
  value!: string;

  @AllowNull(false)
  @Column({
    type: DataType.ENUM('call-done', 'follow-up', 'in-progress', 'invalid', 'loss', 'mail-done', 'no-action', 'on-hold', 'price-awaited', 'quotation-shared', 'won', 'open', 'enquiry-received'),
    field: 'status',
    defaultValue: 'in-progress',
  })
  status!: string;

  @Column({
    type: DataType.STRING(60),
    field: 'source',
  })
  source!: string;

  @Column({
    type: DataType.TEXT,
    field: 'description',
  })
  description!: string;

  @AllowNull(true)
  @Column({ type: DataType.STRING(255), field: 'reason', })
  reason!: string;

  @IsUrl
  @AllowNull(true)
  @Column({ type: DataType.STRING(255), field: 'linkedin_url', })
  linkedin_url!: string;

  @Column({
    type: DataType.STRING(20),
    field: 'bom',
  })
  bom!: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    field: 'assigned_to',
  })
  assigned_to!: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    field: 'assigned_by',
  })
  assigned_by!: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    field: 'fv_assigned_to',
  })
  fv_assigned_to!: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    field: 'fv_assigned_by',
  })
  fv_assigned_by!: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    field: 'created_by',
  })
  created_by!: number;

  @Column({
    type: DataType.DATE,
    field: 'lastContact',
  })
  lastContact!: Date;

  @AllowNull(true)
  @Column({ type: DataType.STRING(15), field: "employee_count" })
  employee_count!: string;

  @BelongsTo(() => User, { as: 'assignedTo', foreignKey: 'assigned_to' })
  assignedTo!: User;

  @BelongsTo(() => User, { as: 'assignedBy', foreignKey: 'assigned_by' })
  assignedBy!: User;

  @BelongsTo(() => User, { as: 'fvAssignedTo', foreignKey: 'fv_assigned_to' })
  fvAssignedTo!: User;

  @BelongsTo(() => User, { as: 'fvAssignedBy', foreignKey: 'fv_assigned_by' })
  fvAssignedBy!: User;

  @BelongsTo(() => User, { as: 'createdBy', foreignKey: 'created_by' })
  createdBy!: User;

  @HasMany(() => CallLogs, {
    foreignKey: 'type_id',
    scope: { type: 'lead' },
    as: 'callLogs',
    constraints: false,
  })
  callLogs!: CallLogs[];

  @HasMany(() => LeadProduct)
  leadProducts!: LeadProduct[];

  @HasMany(() => EntityTags, { as: 'entityTags', foreignKey: 'entity_id',  scope: { entity_type: 'lead' }, constraints: false, onDelete: "no action" })
  entityTags!: EntityTags[];

  @BelongsToMany(() => Product, {
    through: () => LeadProduct,
    foreignKey: 'lead_id',
    otherKey: 'product_id',
    as: 'products',
    timestamps: false
  })
  public products!: Product[];

  @BeforeCreate
  static setCreatedBy(instance: Lead, options: any) {
    if (options.userId) {
      instance.created_by = options.userId;
    }
  }
  @BeforeCreate
  @BeforeUpdate
  static formatFields(instance: Lead) {
    if (instance.name) {
      instance.name = toSentenceCase(instance.name);
    }
    if (instance.company) {
      instance.company = toSentenceCase(instance.company);
    }
  }
}