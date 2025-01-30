import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import Customer from './customer';
import Product from './product';

@Table({ tableName: 'customer_product', timestamps: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt'] } } })
export default class CustomerProduct extends Model {
    
    @AllowNull(false)
    @ForeignKey(() => Customer)
    @Column({ type: DataType.INTEGER, field: "customer_id" })
    customer_id!: number

    @AllowNull(true)
    @ForeignKey(() => Product)
    @Column({ type: DataType.INTEGER, field: "product_id" })
    product_id!: number

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "quantity", defaultValue: 0 })
    quantity!: number

    @AllowNull(false)
    @Column({ type: DataType.ENUM('active', 'inactive'), field: "status",  defaultValue: 'active' })
    status!: string

    @BelongsTo(() => Customer)
    customer!: Customer;

    @BelongsTo(() => Product)
    product!: Product;
}
