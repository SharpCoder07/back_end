import 'reflect-metadata';
import { Column, DataType, Model, Table} from "sequelize-typescript";

@Table({tableName: 'password_resets', timestamps: true})
export default class PasswordReset extends Model{
    @Column({
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    })
    id!: number; 

    @Column({type: DataType.STRING(100), unique: true, field: "email"})
    email?:string

    @Column({type: DataType.STRING(), allowNull: true, field: "token"})
    token?:string

    @Column({type: DataType.DATE, allowNull: true, field: "expiredAt"})
    expiredAt?:Date
}
