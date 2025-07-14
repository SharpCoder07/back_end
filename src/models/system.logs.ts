import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, HasMany, Model, Table } from "sequelize-typescript";
import User from './user';

@Table({ tableName: "system_logs", paranoid: true, defaultScope: { attributes: { exclude: ['updatedAt', 'deletedAt'] } } })
export default class SystemLogs extends Model<SystemLogs> {

    @AllowNull(true)
    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER, field: "actioned_by" })
    actioned_by!: number;

    @AllowNull(false)
    @Column({ type: DataType.JSON, field: "data" })
    data!: string;

    @AllowNull(false)
    @Column({ type: DataType.STRING(40), field: "type" })
    type!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(40), field: "type_id" })
    type_id!: number;

    @AllowNull(true)
    @Column({ type: DataType.STRING(50), field: "parent_type" })
    parent_type!: string;

    @AllowNull(true)
    @Column({ type: DataType.INTEGER, field: "parent_id" })
    parent_id!: number;

    @AllowNull(false)
    @Column({ type: DataType.STRING(60), field: "action" })
    action!: string;

    @AllowNull(false)
    @Column({ type: DataType.STRING(40), field: "ip_address" })
    ip_address!: string;

    @AllowNull(false)
    @Column({ type: DataType.STRING(255), field: "user_agent" })
    user_agent!: string;

    @AllowNull(false)
    @Column({ type: DataType.STRING(255), field: "message" })
    message!: string;

    @BelongsTo(() => User)
    user!: User;

    // @HasMany(() => SystemLogs, { foreignKey: 'parent_id',  scope: { type: 'customer' }, constraints: false, as: 'children' })
    // children!: SystemLogs[]

    // @BelongsTo(() => SystemLogs, { foreignKey: 'parent_id', as: 'parent', constraints: false, scope: { parent_type: 'customer' } })
    // parent!: SystemLogs;

    @HasMany(() => SystemLogs, { foreignKey: 'parent_id', as: 'children',  sourceKey: 'id' })
    children!: SystemLogs;


}