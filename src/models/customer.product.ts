import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, HasMany, HasOne, Model, Table } from "sequelize-typescript";
import BillingAddress from './billing.address';
import Customer from './customer';
import Product from './product';
import User from './user';

@Table({
    tableName: 'customer_product',
    paranoid: true,
    defaultScope: { attributes: { exclude: [ 'updatedAt'] } }
})
export default class CustomerProduct extends Model {

    @AllowNull(false)
    @ForeignKey(() => Customer)
    @Column({ type: DataType.INTEGER, field: "customer_id" })
    customer_id!: number;

    @AllowNull(false)
    @ForeignKey(() => BillingAddress)
    @Column({ type: DataType.INTEGER, field: "billing_address_id" })
    billing_address_id!: number;

    @AllowNull(true)
    @ForeignKey(() => Product)
    @Column({ type: DataType.INTEGER, field: "product_id" })
    product_id!: number;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, field: "parent_id" })
    parent_id!: number;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, field: "renewal_id" })
    renewal_id!: number;

    @AllowNull(true)
    @Column({ type: DataType.STRING(10), field: "quantity", defaultValue: 0 })
    quantity!: string;

    @AllowNull(true)
    @Column({ type: DataType.DATE, field: "start_date" })
    start_date!: Date | null;

    @AllowNull(true)
    @Column({ type: DataType.DATE, field: "expiry_date" })
    expiry_date!: Date | null;

    @AllowNull(true)
    @Column({ type: DataType.STRING(100), field: "invoice_no", defaultValue: '' })
    invoice_no!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(100), field: "domain_tenant", })
    domain_tenant!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(255), field: "vendor", })
    vendor!: string;

    @AllowNull(true)
    @Column({ type: DataType.ENUM('addon', 'fresh', 'renewal'), field: "product_type" })
    product_type!: string;

    @AllowNull(true)
    @Column({ type: DataType.TEXT, field: "description" })
    description!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(255), field: "reason" })
    reason!: string;

    @AllowNull(true)
    @Column({ type: DataType.ENUM('daily', 'weekly', 'monthly', 'monthly_with_annual_commitment', 'quarterly', '6_months', 'annual', '2_years', '3_years', '5_years'), field: "payment_terms" })
    payment_terms!: string;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('active', 'inactive', 'renewed', 'expired'), field: "status", defaultValue: 'active'})
    status!: string;

    @AllowNull(true)
    @Column({ type: DataType.ENUM('no-action', 'intent-received', 'lost', 'call-not-answered', 'upgrade', 'po-received', 'payment-received'), field: "stage", defaultValue: 'no-action'})
    stage!: string;

    @AllowNull(true)
    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER, field: "created_by" })
    created_by!: number;

    @BelongsTo(() => Customer, { foreignKey: 'customer_id', as: 'customer' })
    customer!: Customer;

    @BelongsTo(() => User, { foreignKey: 'created_by', as: 'createdBy' })
    createdBy!: User;

    @HasOne(() => BillingAddress, { foreignKey: 'id', sourceKey: 'billing_address_id', as: 'billing_address' })

    @BelongsTo(() => Product, { foreignKey: 'product_id', as: 'product' })
    product!: Product;

    @HasMany(() => CustomerProduct, { foreignKey: 'parent_id', as: 'children' })
    children!: CustomerProduct[]

    @HasMany(() => CustomerProduct, { foreignKey: 'renewal_id', as: 'renewals' })
    renewals!: CustomerProduct[]

    @BelongsTo(() => CustomerProduct, { foreignKey: 'renewal_id', as: 'renewal_order_parent' })
    renewal_order_parent!: CustomerProduct
}
