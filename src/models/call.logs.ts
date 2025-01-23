import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import User from './user';
import { DateWithTime } from '../utils/date.with.time';

@Table({
    tableName: "call_logs",
    paranoid: true,
    defaultScope: {
        attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
    }
})
export default class CallLogs extends Model<CallLogs> {

    @AllowNull(false)
    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER, field: "called_by" })
    called_by!: number;

    @AllowNull(false)
    @Column({
        type: DataType.STRING(40),
        field: "type",
        get() {
            const rawValue = this.getDataValue('type') as string;
            return rawValue
                ? rawValue
                    .split('_')
                    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ')
                : null;
        }
    })
    type!: string;

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "type_id" })
    type_id!: number;

    @AllowNull(true)
    @Column({
        type: DataType.ENUM('connected', 'disconnected', 'not_reachable', 'invalid_no'),
        field: "status",
        get() {
            const rawValue = this.getDataValue('status') as string;
            return rawValue
                ? rawValue
                    .split('_')
                    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ')
                : null;
        }
    })
    status!: string;

    @AllowNull(true)
    @Column({
        type: DataType.ENUM('positive', 'negative'),
        field: "feedback_type",
        get() {
            const rawValue = this.getDataValue('feedback_type') as string;
            return rawValue
                ? rawValue
                    .split(' ')
                    .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize each word
                    .join(' ')
                : null;
        }
    })
    feedback_type!: string;


    @AllowNull(true)
    @Column({
        type: DataType.ENUM('interested', 'not_interested', 'price_issue', 'compliance_issue'),
        field: "response",
        get() {
            const rawValue = this.getDataValue('response') as string;
            return rawValue
                ? rawValue
                    .split('_')
                    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ')
                : null;
        }
    })
    response!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING, field: "rescheduled_at" })
    rescheduled_at!: string;

    @AllowNull(true)
    @Column({ type: DataType.STRING(255), field: "remarks" })
    remarks!: string;

    @BelongsTo(() => User)
    calledBy!: User;
}
