import { AllowNull, BeforeSave, BelongsTo, Column, DataType, Default, ForeignKey, Length, Model, Table, BelongsToMany, Index, BeforeCreate, BeforeUpdate } from "sequelize-typescript";
import Designation from './designation';
import Department from './department';
import Customer from './customer';
import { GENDER } from "../utils/enum.data";
import { toSentenceCase } from "../utils/sentence.case.format";

@Table({ tableName: 'employees', paranoid: true, defaultScope: { attributes: { exclude: ['customer_id', 'department_id', 'designation_id', 'createdAt', 'updatedAt', 'deletedAt'] } } })
export class Employee extends Model {

    @ForeignKey(() => Customer)
    @Column({ type: DataType.INTEGER, allowNull: false, field: "customer_id" })
    customer_id?: number

    @Column({ type: DataType.STRING(60), allowNull: false, field: "first_name" })
    first_name?: string

    @Column({ type: DataType.STRING(60), allowNull: true, field: "last_name" })
    last_name?: string

    @Column({ type: DataType.STRING(60), unique: true, field: "email" })
    email?: string

    @AllowNull(true)
    @Column({ type: DataType.STRING(6), allowNull: true, field: "country_code" })
    country_code?: string;

    @Length({ min: 0, max: 18 })
    @Column({ type: DataType.STRING(16), allowNull: true, field: "phone" })
    phone?: string

    @Column({ type: DataType.DATE, allowNull: true, field: "dob" })
    dob?: Date | null

    @Column({ type: DataType.STRING(200), allowNull: true, field: "avatar" })
    avatar?: string

    @ForeignKey(() => Department)
    @Column({ type: DataType.INTEGER, allowNull: true, field: "department_id" })
    department_id?: number

    @ForeignKey(() => Designation)
    @Column({ type: DataType.INTEGER, allowNull: true, field: "designation_id" })
    designation_id?: number

    @Column({ type: DataType.ENUM(...Object.values(GENDER)), allowNull: true, field: "gender" })
    gender?: GENDER

    @Column({ type: DataType.BOOLEAN, allowNull: true, field: "is_contact_person" })
    is_contact_person?: boolean

    @BelongsTo(() => Department, { onDelete: "no action", foreignKey: "department_id" })
    department!: Department;

    @BelongsTo(() => Designation, { onDelete: "no action", foreignKey: "designation_id" })
    designation!: Designation;

    @BelongsTo(() => Customer, { onDelete: "no action", foreignKey: "customer_id", as: "customer" })
    customer!: Customer;

    @BeforeCreate
    @BeforeUpdate
    static formatFields(instance: Employee) {
        if (instance.first_name) {
            instance.first_name = toSentenceCase(instance.first_name);
        }
        if (instance.last_name) {
            instance.last_name = toSentenceCase(instance.last_name);
        }
    }

}

// Employee.init({
//     id: {
//         type: DataTypes.INTEGER,
//         autoIncrement: true,
//         primaryKey: true,
//     },
//     first_name: {
//         type: DataTypes.STRING,
//         allowNull: false,
//     },
//     last_name: {
//         type: DataTypes.STRING,
//         allowNull: false,
//     },
//     email: {
//         type: DataTypes.STRING,
//         allowNull: false,
//     },
//     phone_no: {
//         type: DataTypes.STRING,
//         allowNull: false,
//     },
//     department_id: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//     },
//     designation_id: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//     },
//     customer_id: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//     },
//     gender: {
//         type: DataTypes.STRING,
//         allowNull: false,
//     },
//     avatar: {
//         type: DataTypes.STRING,
//         allowNull: true,
//     },
// },
//     {
//         sequelize,
//         tableName: 'employees',
//         timestamps: true,
//         paranoid: true
//     })

// Employee.belongsTo(Department, { as: 'department', foreignKey: 'department_id' });
// Employee.belongsTo(Designation, { as: 'designation', foreignKey: 'designation_id' });
// Employee.belongsTo(Customer, { as: 'customer', foreignKey: 'customer_id' });
export default Employee