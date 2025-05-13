import 'reflect-metadata';
import { AllowNull, Column, DataType, Length, Model, Table, ForeignKey, BelongsTo } from "sequelize-typescript";
import User from './user';

@Table({ tableName: 'notifications', paranoid: true, defaultScope: { attributes: { exclude: ['updatedAt', 'deletedAt'] } } })
export default class Notification extends Model {
    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    id!: number;

    @AllowNull(false)
    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER })
    user_id!: number;

    @AllowNull(false)
    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER })
    triggered_by!: number;

    @AllowNull(true)
    @Column({ type: DataType.STRING(150) })
    title!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(255) })
    message!: string;

    @AllowNull(false)
    @Column({ type: DataType.BOOLEAN, defaultValue: false })
    is_read!: boolean;

    @BelongsTo(() => User, { foreignKey: 'user_id', as: 'user' })
    user!: User

    @BelongsTo(() => User, { foreignKey: 'triggered_by', as: 'triggeredBy' })
    triggeredBy!: User

}