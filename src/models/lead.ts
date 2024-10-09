import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';  // Adjust the path as necessary

interface LeadAttributes {
  id: number;
  name: string;
  company?: string;
  email: string;
  phone?: string;
  description?: string;
  address?: string;
  zipcode?: string;
  city?: string;
  state?: string;
  country?: string;
  value?: number;
  tags?: string;
  status: string;
  source?: string;
  lastContact?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

interface LeadCreationAttributes extends Optional<LeadAttributes, 'id' | 'company' | 'phone' | 'value' | 'tags' | 'source' | 'lastContact' | 'createdAt' | 'updatedAt'> {}

class Lead extends Model<LeadAttributes, LeadCreationAttributes> implements LeadAttributes {
  public id!: number;
  public name!: string;
  public company!: string;
  public email!: string;
  public phone!: string;
  public description!: string;
  public address!: string;
  public zipcode!: string;
  public city!: string;
  public state!: string;
  public country!: string;
  public value!: number;
  public tags!: string;
  public status!: string;
  public source!: string;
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
      defaultValue: 'active',
    },
    source: {
      type: DataTypes.STRING,
    },
    lastContact: {
      type: DataTypes.DATE,
    },
    description: {
      type: DataTypes.STRING(255),
    },
  },
  {
    sequelize,
    tableName: 'Leads',
    paranoid: true,
  }
);

export default Lead;
