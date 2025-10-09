import 'reflect-metadata';
import { AllowNull, BeforeCreate, BeforeUpdate, BelongsTo, Column, DataType, ForeignKey, HasMany, Model, Table } from "sequelize-typescript";
import { toSentenceCase } from '../utils/sentence.case.format';
import BillingAddress from './billing.address';
import CustomCategory from './custom.category';
import CustomerProduct from './customer.product';
import Employee from './employee';
import { EntityTags } from './entity.tag';
import FieldVisit from './field.visit';
import { ProductTicket } from './product.ticket';
import ShippingAddress from './shipping.address';
import Subscription from './subscription';
import User from './user';

@Table({ tableName: 'customers', paranoid: true, defaultScope: { attributes: { exclude: [ 'updatedAt', 'deletedAt'] } } })
export default class Customer extends Model {
    @AllowNull(false)
    @Column({ type: DataType.STRING(250), field: "company" })
    company!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(20), field: 'company_type'})
    company_type!: string;

    @AllowNull(true)
    @ForeignKey(()=> CustomCategory)
    @Column({ type: DataType.INTEGER, field: 'cust_cat_id'})
    cust_cat_id!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(40), field: "gst_no" })
    gst_no!: string | null;

    @AllowNull(true)
    @Column({ type: DataType.STRING(6) })
    country_code?: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(18), field: "phone" })
    phone!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(155), field: "official_email" })
    official_email!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(255), field: "linkedin_url" })
    linkedin_url!: string;

    @AllowNull(true)
    @Column({ type: DataType.DATE, field: "anniversary" })
    anniversary!: Date | null;

    @AllowNull(true)
    @Column({ type: DataType.STRING(100), field: "website" })
    website!: string | null;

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

     @ForeignKey(() => User)
      @Column({
        type: DataType.INTEGER,
        field: 'created_by',
      })
      created_by!: number;

    @AllowNull(true)
    @Column({ type: DataType.STRING(255), field: "specify_other" })
    specify_other!: string;

    // @Column({ type: DataType.JSON, allowNull: true })
    // public tags!: string[] | null;

    // public getTags(): string[] | null {
    //     return this.tags;
    // }

    @AllowNull(true)
    @Column({ type: DataType.ENUM('active','inactive', 'blacklisted'), field: "status", defaultValue: 'active' })
    status!: string;

    @AllowNull(true)
    @Column({ type: DataType.ENUM('agriculture','automotive','banking','construction','consulting','education','energy','finance','government','healthcare','hospitality','manufacturing','media','retail','research','staffing-and-recruiting','information-technology','transportation','other'), field: "industry_type" })
    industry_type!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(15), field: "employee_count" })
    employee_count!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(25), field: "cin_number" })
    cin_number!: string;

    @HasMany(() => BillingAddress, { onDelete: "no action", foreignKey: "customer_id" })
    billingaddresses!: BillingAddress[];

    @HasMany(() => ShippingAddress, { onDelete: "no action", foreignKey: "customer_id" })
    shippingaddresses!: ShippingAddress[];    
    
    @HasMany(() => Employee, {as: 'employees', foreignKey: "customer_id",  })
    employees!: Employee[];

    @HasMany(() => Subscription, { onDelete: "no action", foreignKey: "customer_id" })
    subscriptions!: Subscription[];

    @HasMany(() => ProductTicket, { onDelete: "no action", foreignKey: "customer_id" })
    productTickets!: ProductTicket[];

    @HasMany(() => CustomerProduct, { onDelete: "no action", foreignKey: "customer_id" })
    products!: CustomerProduct[];

    @BeforeCreate
    static setCreatedBy(instance: Customer, options: any) {
      if (options.userId) {
        instance.created_by = options.userId;
      }
    }

    @BelongsTo(() => User, { as: 'createdBy', foreignKey: 'created_by' })
    createdBy!: User;

    @BelongsTo(() => CustomCategory, { as: 'customCategory', foreignKey: 'cust_cat_id' })
    customCategory!: CustomCategory;


    @HasMany(() => FieldVisit, { as: 'fieldVisits', foreignKey: 'customer_id' })
    fieldVisits!: FieldVisit[];

    @HasMany(() => EntityTags, { as: 'entityTags', foreignKey: 'entity_id',  scope: { entity_type: 'customer' }, constraints: false, onDelete: "no action" })
    entityTags!: EntityTags[];

    @BeforeCreate
    @BeforeUpdate
      static formatFields(instance: Customer) {
        if (instance.company) {
          instance.company = toSentenceCase(instance.company);
        }
      }
}
