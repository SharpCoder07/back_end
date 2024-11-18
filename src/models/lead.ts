import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';  // Adjust the path as necessary
import User from './user';

interface LeadAttributes {
  id: number;
  product_id?: number;
  name: string;
  company?: string;
  email: string;
  phone?: string;
  designation?: string;
  department?: string;
  website?: string;
  address?: string;
  zipcode?: string;
  city?: string;
  state?: string;
  country?: string;
  value?: number;
  tags?: string;
  status: string;
  source?: string;
  assigned_to?: number;
  assigned_by?: number;
  lastContact?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

interface LeadCreationAttributes extends Optional<LeadAttributes, 'id' | 'company' | 'phone' | 'value' | 'tags' | 'source' | 'lastContact' | 'createdAt' | 'updatedAt'> {}

class Lead extends Model<LeadAttributes, LeadCreationAttributes> implements LeadAttributes {
  public id!: number;
  public product_id?: number;
  public name!: string;
  public company!: string;
  public email!: string;
  public phone!: string;
  public designation!: string;
  public department!: string;
  public website!: string;
  public address!: string;
  public zipcode!: string;
  public city!: string;
  public state!: string;
  public country!: string;
  public value!: number;
  public tags!: string;
  public status!: string;
  public source!: string;
  public assigned_to!: number;
  public assigned_by!: number;
  public lastContact!: Date;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Lead.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    company: {
      type: DataTypes.STRING,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    phone: {
      type: DataTypes.STRING,
    },
    address: {
      type: DataTypes.STRING,
    },
    zipcode: {
      type: DataTypes.STRING,
    },
    city: {
      type: DataTypes.STRING,
    },
    state: {
      type: DataTypes.STRING,
    },
    country: {
      type: DataTypes.STRING,
    },
    value: {
      type: DataTypes.STRING,
    },
    tags: {
      type: DataTypes.STRING,
    },
    status: {
      type: DataTypes.ENUM('open', 'converted', 'closed', 'lost'),
      allowNull: false,
      defaultValue: 'open',
    },
    source: {
      type: DataTypes.STRING,
    },
    assigned_to: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    },
    assigned_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    },
    lastContact: {
      type: DataTypes.DATE,
    },
    designation: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    department: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    website: {
      type: DataTypes.STRING(255),
    },
  },
  {
    sequelize,
    tableName: 'leads',
    paranoid: true,
  }
);

Lead.belongsTo(User, {
  foreignKey: 'assigned_to',
  as: 'assignedTo',
});
Lead.belongsTo(User, {
  foreignKey: 'assigned_by',
  as: 'assignedBy',
});

export default Lead;
