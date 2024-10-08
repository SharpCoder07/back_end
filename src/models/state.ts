import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Length, Model, Table } from "sequelize-typescript";
import Country from './country';

@Table({ tableName: 'states' })
export default class State extends Model {
    @Length({ min: 3, max: 60 })
    @AllowNull(false)
    @Column({ type: DataType.STRING(60), field: "name" })
    name!: string;

    @ForeignKey(() => Country)
    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "country_id" })
    country_id!: number;
}
