import 'reflect-metadata';
import { AllowNull, Column, DataType, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import Customer from './customer';
import Product from './product';

@Table({ tableName: 'customer_product', timestamps: false, freezeTableName: true })
export default class CustomerProduct extends Model {
    
    @AllowNull(false)
    @ForeignKey(() => Customer)
    @PrimaryKey
    @Column({ type: DataType.INTEGER, field: "customer_id" })
    customer_id!: number

    @AllowNull(true)
    @ForeignKey(() => Product)
    @Column({ type: DataType.INTEGER, field: "product_id" })
    product_id!: number
}
