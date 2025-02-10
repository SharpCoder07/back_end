import { Table, Column, Model, DataType, ForeignKey, BelongsTo} from "sequelize-typescript";
import Product from "./product";
import Customer from "./customer";

@Table({ tableName: "feedback_links", paranoid: true, defaultScope: { attributes: { exclude: ["customer_id", "product_id", "createdAt", "updatedAt", "deletedAt"] } } })

export default class FeedbackLink extends Model {
    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    id!: number;

    @ForeignKey(() => Customer)
    @Column({ type: DataType.INTEGER, allowNull: false, field: "customer_id" })
    customer_id!: number;

    @ForeignKey(() => Product)
    @Column({ type: DataType.INTEGER, allowNull: false, field: "product_id" })
    product_id!: string;

    @Column({ type: DataType.ENUM('product_feedback', 'service_feedback', 'general_feedback'), allowNull: false, field: "type" })
    type!: string;

    @Column({ type: DataType.STRING(255), allowNull: false, field: "link", unique: true })
    link!: string;

    @Column({ type: DataType.ENUM('active', 'inactive'), allowNull: false, field: "status", defaultValue: 'active' })
    status!: string;

    @BelongsTo(() => Customer)
    customer!: Customer

    @BelongsTo(() => Product)
    product!: Product
}