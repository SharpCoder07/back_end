import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import User from './user';

@Table({ tableName: "call_logs", paranoid:true })
export default class CallLogs extends Model<CallLogs> {

    @AllowNull(false)
    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER, field: "called_by" })
    called_by!: number;

    @AllowNull(false)
    @Column({ type: DataType.STRING(40), field: "type" })
    type!: string;

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "type_id" })
    type_id!: number;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('connected', 'disconnected', 'not_reachable', 'invalid_no'), field: "status" })
    status!: string;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('positive', 'negative'), field: "feedback_type" })
    feedback_type!: string;

    @AllowNull(false)
    @Column({ type: DataType.ENUM('interested', 'not_interested', 'price_issue', 'compliance_issue'), field: "response" })
    response!: string;

    @AllowNull(false)
    @Column({ type: DataType.STRING(255), field: "rescheduled_at" })
    rescheduled_at!: Date;

    @AllowNull(false)
    @Column({ type: DataType.STRING(255), field: "remarks" })
    remarks!: string;

    @BelongsTo(() => User)
    user!: User;

}