import 'reflect-metadata';
import { AllowNull, Column, DataType, Length, Model, Table } from "sequelize-typescript";

@Table({
    tableName: 'countries',
    timestamps: false
 })
export default class Country extends Model {
    
    @Length({ min: 2, max: 3 })
    @AllowNull(false)
    @Column({ type: DataType.STRING(3), field: "shortname" })
    shortname!: string;

    @Length({ min: 3, max: 60 })
    @AllowNull(false)
    @Column({ type: DataType.STRING(60), field: "name" })
    name!: string;

    @Length({ min: 1, max: 16 })
    @AllowNull(false)
    @Column({ type: DataType.STRING(16), unique: true, field: "phonecode" })
    phonecode!: string;
}
