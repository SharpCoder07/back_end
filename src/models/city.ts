import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import State from './state';

@Table({ tableName: 'cities', paranoid: false })
export default class City extends Model {
    @AllowNull(false)
    @Column({ type: DataType.STRING(60), field: "name" })
    name!: string;

    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "state_id" })
    state_id!: number;

}