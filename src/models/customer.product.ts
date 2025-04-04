import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import Customer from './customer';
import Product from './product';

@Table({
    tableName: 'customer_product',
    timestamps: true,
    defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt'] } }
})
export default class CustomerProduct extends Model {

    @AllowNull(false)
    @ForeignKey(() => Customer)
    @Column({ type: DataType.INTEGER, field: "customer_id" })
    customer_id!: number;

    @AllowNull(true)
    @ForeignKey(() => Product)
    @Column({ type: DataType.INTEGER, field: "product_id" })
    product_id!: number;

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "quantity", defaultValue: 0 })
    quantity!: number;

    @AllowNull(true)
    @Column({ type: DataType.DATE, field: "purchase_date" })
    purchase_date!: Date | null;

    @AllowNull(true)
    @Column({ type: DataType.DATE, field: "start_date" })
    start_date!: Date | null;

    @AllowNull(true)
    @Column({ type: DataType.DATE, field: "expiry_date" })
    expiry_date!: Date | null;

    @AllowNull(true)
    @Column({ type: DataType.STRING(100), field: "licence_no", defaultValue: '' })
    licence_no!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(100), field: "proposal_no", defaultValue: '' })
    proposal_no!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(100), field: "invoice_no", defaultValue: '' })
    invoice_no!: string;

    @AllowNull(false)
    @Column({
        type: DataType.ENUM('monthly', '3-monthly', '6-monthly', 'yearly', 'custom'),
        field: "billing_cycle"
    })
    billing_cycle!: string;

    @AllowNull(false)
    @Column({
        type: DataType.ENUM('active', 'inactive'),
        field: "status",
        defaultValue: 'active'
    })
    status!: string;

    @BelongsTo(() => Customer)
    customer!: Customer;

    @BelongsTo(() => Product)
    product!: Product;
}
