import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/db';
import Company from './company';

interface DesignationAttributes {
    id: number;
    company_id: number;
    name: string;
    status: string;
    description: string;
    department_id: number;
    createdAt?: Date;
    updatedAt?: Date;
}

interface DesignationCreationAttributes extends Optional<DesignationAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

export class Designation extends Model<DesignationAttributes, DesignationCreationAttributes> implements DesignationAttributes {
    public id!: number;
    public name!: string;
    public company_id!: number;
    public department_id!: number;
    public description!: string;
    public status!: string;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Designation.init({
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
    },
    department_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM('active', 'inactive'),
        allowNull: false,
        defaultValue: 'active'
    }
}, {
    sequelize,
    tableName: 'designations',
    timestamps: true,
    paranoid: true
})

Designation.belongsTo(Company, { foreignKey: 'company_id', targetKey: 'id', as: 'company' });

export default Designation