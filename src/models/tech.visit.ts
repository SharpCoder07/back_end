import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, Length, Model, Table } from "sequelize-typescript";
import User from './user';
import { ProductTicket } from './product.ticket';

@Table({ tableName: 'tech_visits', paranoid: true, defaultScope: { attributes: { exclude: [ 'updatedAt', 'deletedAt'] } } })

export default class TechVisit extends Model {

    @Length({ max: 20 })
    @AllowNull(false)
    @Column({ type: DataType.STRING(15), field: "ticket_id" })
    ticket_id!: string;

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "type_id" })
    type_id!: string;

    @AllowNull(false)
    @Column({ type: DataType.STRING(50), field: "type" })
    type!: string;

    @AllowNull(false)
    @Column({ type: DataType.DATE, field: "visited_at" })
    visited_at!: Date;

    @AllowNull(false)
    @Column({ type: DataType.STRING(255), field: "remark" })
    remark!: string;

    @AllowNull(false)
    @Column({ type: DataType.STRING(255), field: "destination" })
    destination!: string;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, field: "approved_by" })
    approved_by!: string;

    @AllowNull(true)
    @Column({ type: DataType.BOOLEAN, field: "is_approved",  defaultValue: null })
    is_approved!: boolean;

    @BelongsTo(() => User, { foreignKey: 'approved_by', as: 'approvedBy'} )
    user!: User

    @BelongsTo(() => ProductTicket, { foreignKey: 'ticket_id', as: 'productTicket'} )
    productTicket!: ProductTicket
}