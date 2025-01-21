import { Model, DataType, Column, BelongsTo, ForeignKey, Table, HasMany, Unique } from 'sequelize-typescript';

@Table({ tableName: 'modules', paranoid: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }} })
export class Module extends Model {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    })
    id!: number;

    @Unique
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

    @HasMany(() => Module, {
        foreignKey: 'parent_id',
        as: 'child',
    })
    child!: Module;
}