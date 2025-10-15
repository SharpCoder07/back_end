import 'reflect-metadata';
import { AllowNull, Column, DataType, Default, Model, Table, BelongsTo, ForeignKey } from "sequelize-typescript";
import User from './user';

@Table({ tableName: 'replies', paranoid: true, defaultScope: { attributes: { exclude: ['updatedAt', 'deletedAt'] } } })

export default class Reply extends Model {

    @AllowNull(false)
    @Column({ type: DataType.ENUM('product', 'subscription', 'anonymous'), field: "ticket_type" })
    ticket_type!: string;

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "ticket_id" })
    ticket_id!: string;

    @AllowNull(false)
    @Column({ type: DataType.STRING(10), field: "replier_type" })
    replier_type!: string;

    @ForeignKey(() => User)
    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "replier_id" })
    replier_id!: string;

    @AllowNull(true)
    @Default(false)
    @Column({ type: DataType.TEXT('long'), field: "reply" })
    reply!: string;

    @BelongsTo(() => User)
    replier!: User

}
