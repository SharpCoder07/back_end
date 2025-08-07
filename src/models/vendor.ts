import 'reflect-metadata';
import { AllowNull, Column, DataType, HasMany, Model, Table, ForeignKey, BeforeCreate, BelongsTo } from "sequelize-typescript";
import User from './user';

@Table({ tableName: 'vendors', paranoid: true, defaultScope: { attributes: { exclude: [ 'updatedAt', 'deletedAt'] } } })
export default class Vendor extends Model {
    @AllowNull(false)
    @Column({ type: DataType.STRING(250), field: "company" })
    company!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(20), field: 'company_type'})
    company_type!: string;

    @AllowNull(true)
    @Column({ type: DataType.ENUM('Distributor', 'Sub-distributer', 'OEM', 'Reseller', 'Aggregator', 'Other'), field: "business_type", defaultValue: null })
    business_type!: string;
    
    @AllowNull(true)
    @Column({ type: DataType.STRING(120), field: "associated_oem" })
    associated_oem!: string | null;

    @AllowNull(true)
    @Column({ type: DataType.STRING(20), field: "pan_no" })
    pan_no!: string | null;

    @AllowNull(true)
    @Column({ type: DataType.STRING(20), field: "msme" })
    msme!: string | null;
    
    @AllowNull(false)
    @Column({ type: DataType.STRING(40), field: "gst_no" })
    gst_no!: string | null;

    @AllowNull(true)
    @Column({ type: DataType.STRING(40), field: "cin_no" })
    cin_no!: string | null;

    @AllowNull(true)
    @Column({ type: DataType.STRING(14), field: "official_phone" })
    official_phone!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(155), field: "official_email", unique: true })
    official_email!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(100), field: "website" })
    website!: string | null;

    @AllowNull(true)
    @Column({ type: DataType.STRING(15), field: "employee_count" })
    employee_count!: string;  

    @AllowNull(true)
    @Column({ type: DataType.STRING(10), field: "currency" })
    currency!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(250), field: "address" })
    address!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(60), field: "city" })
    city!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(60), field: "state" })
    state!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(10), field: "zipcode" })
    zipcode!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(60), field: "country" })
    country!: string;

    @AllowNull(true)
    @Column({ type: DataType.DOUBLE(), field: "credit_limit" })
    credit_limit!: number;

    @AllowNull(true)
    @Column({ type: DataType.STRING(100), field: "payment_terms" })
    payment_terms!: string;
    
    @ForeignKey(() => User)
    @AllowNull(true)
    @Column({
      type: DataType.INTEGER,
      allowNull: true,
      field: 'created_by',
    })
    created_by!: number;

    @AllowNull(true)
    @Column({ type: DataType.ENUM('active','inactive', 'blacklisted'), field: "status", defaultValue: 'inactive' })
    status!: string;
    
    // @HasMany(() => Employee, { onDelete: "no action", foreignKey: "vendor_id" })
    // employees!: Employee[];

    @BeforeCreate
    static setCreatedBy(instance: Vendor, options: any) {
      if (options.userId) {
        instance.created_by = options.userId;
      }
    }

    @BelongsTo(() => User, { as: 'createdBy', foreignKey: 'created_by' })
    createdBy!: User;
}
