import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/db';  // Adjust the path as necessary

// Define the attributes of the Company model
interface CompanyAttributes {
  id: number;
  company: string;
  vatNumber?: string;
  phone: string;
  website?: string;
  groups?: string;
  currency: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Define attributes for creating a new Company, excluding some optional ones
interface CompanyCreationAttributes extends Optional<
  CompanyAttributes,
  'id' | 'vatNumber' | 'website' | 'groups' | 'createdAt' | 'updatedAt'
> {}

// Define the Company model, implementing the defined attributes
class Company extends Model<CompanyAttributes, CompanyCreationAttributes> implements CompanyAttributes {
  public id!: number;
  public company!: string;
  public vatNumber!: string;
  public phone!: string;
  public website!: string;
  public groups!: string;
  public currency!: string;
  public address!: string;
  public city!: string;
  public state!: string;
  public zipCode!: string;
  public country!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// Initialize the model with the columns and options
Company.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    company: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    vatNumber: {
      type: DataTypes.STRING,
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    website: {
      type: DataTypes.STRING,
    },
    groups: {
      type: DataTypes.STRING,
    },
    currency: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    state: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    zipCode: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    country: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'companies',
    paranoid: true,
  }
);

export default Company;
