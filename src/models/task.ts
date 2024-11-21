import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';
import Company from './company';
import Customer from './customer';

interface TaskAttributes {
  id: number;
  customer_id: number | null;
  type:string;
  is_public: boolean;
  is_billable: boolean;
  attachment: string | null;
  subject: string;
  start_date: Date;
  due_date: Date | null;
  priority:string;
  tags: string[] | null;
  description: string | null;
  status:string;
  created_by:number;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}


export class Task extends Model<TaskAttributes> implements TaskAttributes {
  public id!: number;
  public customer_id!: number | null;
  public type!: string;
  public is_public!: boolean;
  public is_billable!: boolean;
  public attachment!: string | null;
  public subject!: string;
  public start_date!: Date;
  public due_date!: Date | null;
  public priority!: string;
  public tags!: string[] | null;
  public description!: string | null;
  public status!: string;
  public created_by!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date;
}

Task.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    customer_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: Company,
        key: 'id',
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    },
    is_public: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    is_billable: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    type: {
      type: DataTypes.ENUM('public', 'billable'),
      allowNull: true,
    },
    attachment: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    subject: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    start_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    due_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
      allowNull: false,
    },
    tags: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    description: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: 'not_started',
    },
    created_by: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Task',
    tableName: 'tasks',
    paranoid: true,
    timestamps: true,
  }
);

Task.belongsTo(Customer, {
  foreignKey: 'customer_id',
  as: 'customer',
});

export default Task;
