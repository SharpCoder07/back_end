import { Table, Column, Model, DataType, ForeignKey, BelongsTo} from "sequelize-typescript";
import Product from "./product";
import Employee from "./employee";
import FeedbackLink from "./feedback.link";

@Table({ tableName: "feedbacks", paranoid: true, defaultScope: { attributes: { exclude: ["feedback_link_id", "employee_id", "product_id", "createdAt", "updatedAt", "deletedAt"] } } })

export default class Feedback extends Model {
    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    id!: number;

    @ForeignKey(() => Employee)
    @Column({ type: DataType.INTEGER, allowNull: false, field: "employee_id" })
    employee_id!: number;

    @ForeignKey(() => Product)
    @Column({ type: DataType.INTEGER, allowNull: false, field: "product_id" })
    product_id!: string;

    @ForeignKey(() => FeedbackLink)
    @Column({ type: DataType.INTEGER, allowNull: false, field: "feedback_link_id" })
    feedback_link_id!: string;

    @Column({ type: DataType.INTEGER, allowNull: false, field: "rating", defaultValue: "0" })
    rating!: string;

    @Column({ type: DataType.STRING(255), allowNull: false, field: "feedback" })
    feedback!: string;

    @BelongsTo(() => Employee)
    employee!: Employee

    @BelongsTo(() => Product)
    product!: Product

    @BelongsTo(() => FeedbackLink)
    feedbackLink!: FeedbackLink
}