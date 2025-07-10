import 'reflect-metadata';
import { AllowNull, Column, DataType, Model, Table } from "sequelize-typescript";
import User from './user';

@Table({ tableName: 'visit_expenses', paranoid: true, defaultScope: { attributes: { exclude: [ 'updatedAt', 'deletedAt'] } } })
export default class VisitExpense extends Model {
    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "type_id" })
    type_id!: number;

    @AllowNull(false)
    @Column({ type: DataType.STRING(50), field: "type" })
    type!: string;

    @AllowNull(false)
    @Column({ type: DataType.STRING(255), field: "bill_image" })
    bill_image!: string;

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "amount" })
    amount!: number;

    @AllowNull(false)
    @Column({ type: DataType.STRING(150), field: "travelled_by" })
    travelled_by!: string;

    @AllowNull(true)
    @Column({ type: DataType.BOOLEAN, field: "is_approved", defaultValue: null })
    is_approved!: boolean;
}