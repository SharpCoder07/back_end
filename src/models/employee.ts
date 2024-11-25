import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';
import Designation from './designation';
import Department from './department';
import Customer from './customer';

interface EmployeeAttributes {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone_no: string;
    department_id: number;
    designation_id: number;
    customer_id: number;
    gender: string;
    avatar: string;
    createdAt?: Date;
    updatedAt?: Date;
}

interface EmployeeCreationAttributes extends Optional<EmployeeAttributes, 'id' | 'createdAt' | 'updatedAt'> { }

export class Employee extends Model<EmployeeAttributes, EmployeeCreationAttributes> implements EmployeeAttributes {
    public id!: number;
    public first_name!: string;
    public last_name!: string;
    public email!: string;
    public phone_no!: string;
    public department_id!: number;
    public designation_id!: number;
    public customer_id!: number;
    public gender!: string;
    public avatar!: string;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Employee.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    first_name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    last_name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    phone_no: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    department_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    designation_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    customer_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    gender: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    avatar: {
        type: DataTypes.STRING,
        allowNull: true,
    },
},
    {
        sequelize,
        tableName: 'employees',
        timestamps: true,
        paranoid: true
    })

Employee.belongsTo(Department, { as: 'department', foreignKey: 'department_id' });
Employee.belongsTo(Designation, { as: 'designation', foreignKey: 'designation_id' });
Employee.belongsTo(Customer, { as: 'customer', foreignKey: 'customer_id' });


export default Employee