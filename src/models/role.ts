import { BelongsToMany, Column, DataType, Length, Model, Table } from "sequelize-typescript";
import Permission from "./permission";
import User from "./user";

@Table({tableName: 'roles'})

export default class Role extends Model{
    @Length({ min: 3, max: 30 })
    @Column({type: DataType.STRING(60), allowNull: true, validate: {len: [3, 30]}, field: "label"})
    label?:string

    @Length({ min: 3, max: 30 })
    @Column({type: DataType.STRING(60), allowNull: false, field: "name"})
    name?:string

    @BelongsToMany(() => User, { through: 'role_permission', foreignKey: 'role_id', otherKey: 'user_id', as: 'users', timestamps: false })
    public users!: User[];

    @BelongsToMany(() => Permission, { through: 'role_permission', foreignKey: 'role_id', otherKey: 'permission_id', as: 'permissions', timestamps: false })
    public permissions!: Permission[];
}
