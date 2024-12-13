// import { Model, DataTypes, Optional } from 'sequelize';
// import sequelize from '../config/database';

// interface ConfigurationsAttributes {
//     id: number;
//     customer_id?: number;
//     name: string;
//     value: string;
//     type: string;
//     status: string;
//     createdAt?: Date;
//     updatedAt?: Date;
// }

// interface ConfigurationsCreationAttributes extends Optional<ConfigurationsAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

// export class Configurations extends Model<ConfigurationsAttributes, ConfigurationsCreationAttributes> implements ConfigurationsAttributes {
//     public id!: number;
//     public customer_id?: number;
//     public name!: string;
//     public value!: string;
//     public type!: string;
//     public status!: string;
//     public readonly createdAt!: Date;
//     public readonly updatedAt!: Date;
// }

// Configurations.init({
//     id: {
//         type: DataTypes.INTEGER,
//         autoIncrement: true,
//         primaryKey: true,
//     },
//     customer_id: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//     },
//     name: {
//         type: DataTypes.STRING,
//         allowNull: false,
//     },
//     value: {
//         type: DataTypes.JSON,
//         allowNull: false,
//     },
//     type: {
//         type: DataTypes.STRING,
//         allowNull: false,
//     },
//     status: {
//         type: DataTypes.ENUM('active', 'inactive'),
//         allowNull: false,
//         defaultValue: 'active'
//     },
// }, {
//     sequelize,
//     modelName: 'Configurations',
//     timestamps: true,
//     tableName: 'configurations',
//     paranoid: true
// })

// export default Configurations

import { Model, DataType, Column, Table } from 'sequelize-typescript';

@Table({
    tableName: 'configurations',
    paranoid: true,
    defaultScope: {
        attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
    }
})
export class Configurations extends Model<Configurations> {
        @Column({
            type: DataType.INTEGER,
            primaryKey: true,
            autoIncrement: true
        })
        id!: number;

        @Column({
            type: DataType.INTEGER,
            allowNull: false
        })
        customer_id?: number;

        @Column({
            type: DataType.STRING,
            allowNull: false
        })
        name!: string;

        @Column({
            type: DataType.JSON,
            allowNull: false
        })
        value!: string;

        @Column({
            type: DataType.STRING,
            allowNull: false
        })
        type!: string;

        @Column({
            type: DataType.ENUM('active', 'inactive'),
            allowNull: false,
            defaultValue: 'active'
        })
        status!: string;
}