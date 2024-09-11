import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/db';

interface ConfigurationsAttributes {
    id: number;
    name: string;
    value: string;
    type: string;
    createdAt?: Date;
    updatedAt?: Date;
}

interface ConfigurationsCreationAttributes extends Optional<ConfigurationsAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

export class Configurations extends Model<ConfigurationsAttributes, ConfigurationsCreationAttributes> implements ConfigurationsAttributes {
    public id!: number;
    public name!: string;
    public value!: string;
    public type!: string;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Configurations.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    value: {
        type: DataTypes.JSON,
        allowNull: false,
    },
    type: {
        type: DataTypes.STRING,
        allowNull: false,
    },
}, {
    sequelize,
    modelName: 'Configurations',
    timestamps: true,
    tableName: 'configurations',
    paranoid: true
})

export default Configurations