import "reflect-metadata";
import {
  Column,
  DataType,
  Model,
  Table,
  AllowNull,
} from "sequelize-typescript";

@Table({
  tableName: "industry_types",
  paranoid: true,
  defaultScope: {
    attributes: { exclude: ["createdAt", "updatedAt", "deletedAt"] },
  },
})
export default class IndustryType extends Model {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  })
  public id!: number;

  @Column({
    type: DataType.STRING(50),
    allowNull: true,
  })
  public name!: string;

  @AllowNull(false)
  @Column({
    type: DataType.ENUM("active", "inactive"),
    field: "status",
    defaultValue: "active",
  })
  status!: string;
}
