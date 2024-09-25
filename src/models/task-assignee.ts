import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/db';  // Adjust the path as necessary

interface TaskAssigneeAttributes {
  id: number;
  task_id: number;
  assignee_id?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface TaskAssigneeCreationAttributes extends Optional<TaskAssigneeAttributes, 'id' | 'task_id' | 'assignee_id' | 'createdAt' | 'updatedAt'> {}

class TaskAssignee extends Model<TaskAssigneeAttributes, TaskAssigneeCreationAttributes> implements TaskAssigneeAttributes {
    static createbulk(arg0: { task_id: number; assignee_id: number; }): [any] | PromiseLike<[any]> {
        throw new Error("Method not implemented.");
    }
  public id!: number;
  public task_id!: number;
  public assignee_id!: number;;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

TaskAssignee.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    task_id: {
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: 'Tasks',
        key: 'id',
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    },
    assignee_id: {
      type: DataTypes.INTEGER,
    },
  },
  {
    sequelize,
    tableName: 'task_assignees',
    paranoid: true,
  }
);

export default TaskAssignee;
