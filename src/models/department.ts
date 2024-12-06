import {
  Table,
  Column,
  Model,
  DataType,
  HasMany,
} from "sequelize-typescript";
import Employee from "./employee";
import Designation from "./designation";

@Table({ tableName: "departments" }) 
export default class Department extends Model {
    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    public name!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    public description!: string;

    @HasMany(() => Employee)
    employees!: Employee[];

    @HasMany(() => Designation)
    designations!: Designation[];
}