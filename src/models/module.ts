// import { Model, DataTypes, Optional } from 'sequelize';
// import sequelize from '../config/database';

// interface ModuleAttributes {
//     id: number;
//     name: string;
//     status: string;
//     parent_id: number;
//     createdAt?: Date;
//     updatedAt?: Date;
// }

// interface ModuleCreationAttributes extends Optional<ModuleAttributes, 'id' | 'createdAt' | 'updatedAt'> { }

// export class Module extends Model<ModuleAttributes, ModuleCreationAttributes> implements ModuleAttributes {
//     public id!: number;
//     public name!: string;
//     public parent_id!: number;
//     public status!: string;
//     public readonly createdAt!: Date;
//     public readonly updatedAt!: Date;
// }

// Module.init({
//     id: {
//         type: DataTypes.INTEGER,
//         autoIncrement: true,
//         primaryKey: true,
//     },
//     name: {
//         type: DataTypes.STRING,
//         allowNull: false,
//     },
//     parent_id: {
//         type: DataTypes.INTEGER,
//         allowNull: true,
//         references: {
//             model: 'modules',
//             key: 'id'
//         },
//         onDelete: 'CASCADE',
//         onUpdate: 'CASCADE'
//     },
//     status: {
//         type: DataTypes.ENUM('active', 'inactive'),
//         allowNull: false,
//         defaultValue: 'active'
//     }
// }, {
//     sequelize,
//     tableName: 'modules',
//     timestamps: true,
//     paranoid: true
// })

// Module.hasMany(Module, {
//     foreignKey: 'parent_id',
//     as: 'child',
// });

// Module.belongsTo(Module, {
//     foreignKey: 'parent_id',
//     as: 'parent',
// });

// export default Module

import { Model, DataType, Column, BelongsTo, ForeignKey, Table } from 'sequelize-typescript';

@Table({ tableName: 'modules', paranoid: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }} })
export class Module extends Model {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    })
    id!: number;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    name!: string;

    @ForeignKey(() => Module)
    @Column({
        type: DataType.INTEGER,
        allowNull: true,
        references: {
            model: 'modules',
            key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    parent_id!: number;

    @Column({
        type: DataType.ENUM('active', 'inactive'),
        allowNull: false,
        defaultValue: 'active'
    })
    status!: string;

    @BelongsTo(() => Module, {
        foreignKey: 'parent_id',
        as: 'parent',
    })
    parent!: Module;

    @BelongsTo(() => Module, {
        foreignKey: 'parent_id',
        as: 'child',
    })
    child!: Module;
}