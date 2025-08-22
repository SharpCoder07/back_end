import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, Model, Table } from "sequelize-typescript";

@Table({ tableName: 'custom_categories', paranoid: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] } } })
export default class CustomCategory extends Model {
    @AllowNull(false)
    @Column({ type: DataType.STRING(100), field: "name" })
    name!: string;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, field: 'parent_id' })
    parent_id?: number;

     @AllowNull(true)
    @Column({ type: DataType.STRING(60), field: 'type' })
    type?: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(255), field: "icon" })
    icon!: string;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('active', 'inactive'), field: 'status', defaultValue: 'active' })
    status!: string;

    @BelongsTo(() => CustomCategory, { foreignKey: 'parent_id', as: 'parent' })
    parent!: CustomCategory
}