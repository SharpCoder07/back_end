import 'reflect-metadata';
import { Exclude } from "class-transformer";
import { AllowNull, BeforeSave, BelongsTo, Column, DataType, Default, ForeignKey, Length, Model, Table } from "sequelize-typescript";
import { STATUS } from "../utils/enum.data";

@Table({tableName: 'countries'})

export default class Country extends Model{
    @Length({ min: 2, max: 3 })
    @Column({type: DataType.STRING(60), allowNull: false, field: "shortname"})
    shortname?:string

    @Length({ min: 3, max: 60 })
    @Column({type: DataType.STRING(60), allowNull: false, field: "name"})
    name?:string

    @Length({ min: 10, max: 16 })
    @Column({type: DataType.STRING(16), unique: true, allowNull: false, field: "phonecode"})
    phonecode?:string
}
