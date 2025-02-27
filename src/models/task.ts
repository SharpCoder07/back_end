import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany, BelongsToMany } from 'sequelize-typescript';
import  Customer  from './customer';
import  User  from './user';
import { DateWithTime } from '../utils/date.with.time';
import Company from './company';

@Table({ tableName: 'tasks', paranoid: true, defaultScope: { attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] } } })
export class Task extends Model<Task> {
  
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true })
  public id!: number;

  @ForeignKey(() => Customer)
  @Column({ type: DataType.INTEGER, allowNull: true })
  public company_id!: number | null;

  @Column({ type: DataType.ENUM('public', 'billable'), allowNull: true })
  public type!: string;

  @Column({ type: DataType.BOOLEAN, allowNull: false, defaultValue: false })
  public is_public!: boolean;

  @Column({ type: DataType.BOOLEAN, allowNull: false, defaultValue: false })
  public is_billable!: boolean;

  @Column({ type: DataType.STRING(255), allowNull: true })
  public attachment!: string | null;

  @Column({ type: DataType.STRING(150), allowNull: false })
  public subject!: string;

  @DateWithTime({allowNull: false})
  public start_date!: Date;

  @DateWithTime({allowNull: true})
  public due_date!: Date | null;

  @Column({ type: DataType.ENUM('low', 'medium', 'high', 'urgent'), allowNull: false })
  public priority!: string;

  @Column({ type: DataType.JSON, allowNull: true })
  public tags!: string[] | null;

  @Column({ type: DataType.STRING(255), allowNull: true })
  public description!: string | null;

  @Column({ type: DataType.STRING(50), allowNull: false, defaultValue: 'not_started' })
  public status!: string;

  @Column({ type: DataType.INTEGER, allowNull: false })
  public created_by!: number;

  @Column({ type: DataType.DATE, allowNull: false, defaultValue: DataType.NOW })
  public createdAt!: Date;

  @Column({ type: DataType.DATE, allowNull: false, defaultValue: DataType.NOW })
  public updatedAt!: Date;

  @Column({ type: DataType.DATE, allowNull: true })
  public deletedAt!: Date;

  @BelongsTo(() => Company, { foreignKey: 'company_id', as: 'company' })
  public company!: Company;

  @BelongsTo(() => User, { foreignKey: 'created_by', as: 'createdBy' })
  public createdBy!: User;

  @BelongsToMany(() => User, { through: 'task_user', foreignKey: 'task_id', otherKey: 'user_id', as: 'users' })
  public users!: User[];
}
