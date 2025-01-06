import 'reflect-metadata';
import { AllowNull, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import Customer from './customer';
import Product from './product';

@Table({ tableName: 'customer_product', timestamps: false })
export default class CustomerProduct extends Model {
    
    @AllowNull(false)
    @ForeignKey(() => Customer)
    @Column({ type: DataType.INTEGER, field: "customer_id" })
    customer_id!: number

    @AllowNull(true)
    @ForeignKey(() => Product)
    @Column({ type: DataType.INTEGER, field: "product_id" })
    product_id!: number
}
