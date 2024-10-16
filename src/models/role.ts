import { Column, DataType, Length, Model, Table } from "sequelize-typescript";

@Table({tableName: 'roles'})

export default class Role extends Model{
    @Length({ min: 3, max: 30 })
    @Column({type: DataType.STRING(60), allowNull: true, validate: {len: [3, 30]}, field: "label"})
    label?:string

    @Length({ min: 3, max: 30 })
    @Column({type: DataType.STRING(60), allowNull: false, field: "name"})
    name?:string
}
