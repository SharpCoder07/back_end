import 'reflect-metadata';
import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Length, Model, Table } from "sequelize-typescript";
import User from './user';

@Table({ tableName: 'profiles', paranoid: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] } } })
export default class Profile extends Model {
    @ForeignKey(() => User)
    @AllowNull(false)
    @Column({ type: DataType.INTEGER, field: "user_id" })
    user_id!: number;

    @Column({ type: DataType.DATE, allowNull: true, field: "doj", comment: "Date of Joining" })
    doj?: Date;

    @Column({ type: DataType.DATE, allowNull: true, field: "dob", comment: "Date of Birth" })
    dob?: Date;

    @Column({ type: DataType.STRING(16), allowNull: true, field: "ext", comment: "Phone Extension" })
    ext?: string;

    @Column({ type: DataType.DATE, allowNull: true, field: "dol", comment: "Date of Leaving" })
    dol?: Date;

    @Column({ type: DataType.STRING(16), allowNull: true, field: "company_phone" })
    company_phone?: string;

    @Column({ type: DataType.STRING(16), allowNull: true, field: "emp_id" })
    emp_id?: string;

    @BelongsTo(() => User, { onDelete: "CASCADE", foreignKey: "user_id", as: "user" })
    user!: User;
}