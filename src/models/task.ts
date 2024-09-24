import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/db';
import { Company } from './company';

interface TaskAttributes {
  id: number;
  company_id: number | null;
  type: 'public' | 'billable';
  attachment: string | null;
  subject: string;
  start_date: Date;
  due_date: Date | null;
  priority:string;
  related_to: string | null;
  assignees: string[] | null;
  tags: string[] | null;
  description: string | null;
  status:string;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}

interface TaskCreationAttributes extends Optional<TaskAttributes, 'id' | 'company_id' | 'due_date' | 'attachment' | 'related_to' | 'assignees' | 'tags' | 'description' | 'deletedAt'> {}

export class Task extends Model<TaskAttributes, TaskCreationAttributes> implements TaskAttributes {
  public id!: number;
  public company_id!: number | null;
  public type!: 'public' | 'billable';
  public attachment!: string | null;
  public subject!: string;
  public start_date!: Date;
  public due_date!: Date | null;
  public priority!: string;
  public related_to!: string | null;
  public assignees!: string[] | null;
  public tags!: string[] | null;
  public description!: string | null;
  public status!: string;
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
    company_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: Company,
        key: 'id',
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    },
    type: {
      type: DataTypes.ENUM('public', 'billable'),
      allowNull: false,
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
    related_to: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    assignees: {
      type: DataTypes.JSON,
      allowNull: true,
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

Task.belongsTo(Company, {
  foreignKey: 'company_id',
  as: 'company',
});

export default Task;
