import 'reflect-metadata';
import { AllowNull, Column, DataType, HasMany, Length, Model, Table } from "sequelize-typescript";

@Table({ tableName: 'gatepasses', paranoid: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] } } })
export default class Gatepass extends Model {

   @AllowNull(false)
   @Column({ type: DataType.STRING(50), allowNull: false, field: 'document_no' })
   document_no!: string;

    @AllowNull(true)
    @Column({ type: DataType.DATE, allowNull: true, field: 'effective_date' })
    effective_date!: string;

    @AllowNull(false)
    @Column({ type: DataType.STRING(50), allowNull: false, field: 'gp_no' })
    gp_no!: string;

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, allowNull: false, field: 'customer_id' })
    customer_id!: number;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, allowNull: true, field: 'requested_by' })
    requested_by!: number;

    @AllowNull(true)
    @Column({ type: DataType.DATE, allowNull: true, field: 'requested_date' })
    requested_date!: string;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, allowNull: true, field: 'approved_by' })
    approved_by!: number;

    @AllowNull(true)
    @Column({ type: DataType.DATE, allowNull: true, field: 'approved_date' })
    approved_date!: string;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, allowNull: true, field: 'released_by' })
    released_by!: number;

    @AllowNull(true)
    @Column({ type: DataType.DATE, allowNull: true, field: 'released_date' })
    released_date!: string;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, allowNull: true, field: 'checked_by' })
    checked_by!: number;

    @AllowNull(true)
    @Column({ type: DataType.DATE, allowNull: true, field: 'checked_date' })
    checked_date!: string;

    @AllowNull(false)
    @Column({ type: DataType.STRING(255), allowNull: false, field: 'purpose' })
    purpose!: string;

    @AllowNull(false)
    @Column({ type: DataType.STRING(60), allowNull: false, field: 'location' })
    location!: string;

    @AllowNull(false)
    @Column({ type: DataType.STRING(10), allowNull: false, field: 'mode_of_transport' })
    mode_of_transport!: string;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('pending', 'approved', 'released', 'checked', 'cancelled'), allowNull: false, field: 'status', defaultValue: 'pending' })
    status!: string;
}
