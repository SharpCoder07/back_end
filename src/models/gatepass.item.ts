import 'reflect-metadata';
import { AllowNull, Column, DataType, HasMany, Length, Model, Table } from "sequelize-typescript";

@Table({ tableName: 'gatepass_items', paranoid: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] } } })
export default class GatepassItem extends Model {

}