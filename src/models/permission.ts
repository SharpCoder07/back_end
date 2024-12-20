import 'reflect-metadata';
import {BelongsTo, Column, DataType, Default, ForeignKey, Length, Model, Table } from "sequelize-typescript";
import { Module } from './module';

@Table({tableName: 'permissions', timestamps: true})
export default class Permission extends Model{
    @ForeignKey(() => Module )
    @Column({type: DataType.INTEGER, allowNull: false, field: "module_id"})
    module_id?:number

    @Length({ min: 3, max: 60 })
    @Column({type: DataType.STRING(60), allowNull: false, field: "name"})
    name?:string

    @BelongsTo(() => Module, { onDelete: "no action", foreignKey: "module_id" })
    module!: Module;
}
