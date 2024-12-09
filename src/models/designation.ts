import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
} from "sequelize-typescript";
import Department from "./department";

@Table({ tableName: "designations" }) // Replace "designations" with the actual table name
export default class Designation extends Model {
    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    public name!: string;

    @ForeignKey(() => Department)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    public department_id!: number;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    public description!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        defaultValue: "active",
    })
    public status!: string;

    @BelongsTo(() => Department, { onDelete: "no action", foreignKey: "department_id"})
    department!: Department;
}