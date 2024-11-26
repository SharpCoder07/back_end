import "reflect-metadata"
import { AllowNull, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import {Task} from "./task";
import User from "./user";

@Table({
    tableName: "task_user",
    timestamps: false,
})
export default class TaskUser extends Model {
    @AllowNull(false)
    @ForeignKey(() => Task)
    @Column({ type: DataType.INTEGER })
    task_id!: number;

    @AllowNull(false)
    @ForeignKey(() => User)
    @Column({ type: DataType.INTEGER })
    user_id!: number;
    
}

