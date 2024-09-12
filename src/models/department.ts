import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/db';
import Company from './company';

interface DepartmentAttributes {
    id: number;
    company_id: number;
    name: string;
    description: string;
    createdAt?: Date;
    updatedAt?: Date;
}

interface DepartmentCreationAttributes extends Optional<DepartmentAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

export class Department extends Model<DepartmentAttributes, DepartmentCreationAttributes> implements DepartmentAttributes {
    public id!: number;
    public name!: string;
    public company_id!: number;
    public description!: string;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Department.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    company_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    }
}, {
    sequelize,
    tableName: 'departments',
    timestamps: true,
    paranoid: true
})

Department.belongsTo(Company, { foreignKey: 'company_id', targetKey: 'id', as: 'company' });

export default Department