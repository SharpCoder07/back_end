import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/db';  // Adjust the path as necessary

// Define the attributes of the Customer model
interface CustomerAttributes {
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

// Define attributes for creating a new customer, excluding some optional ones
interface CustomerCreationAttributes extends Optional<
  CustomerAttributes,
  'id' | 'vatNumber' | 'website' | 'groups' | 'createdAt' | 'updatedAt'
> {}

// Define the Customer model, implementing the defined attributes
class Customer extends Model<CustomerAttributes, CustomerCreationAttributes> implements CustomerAttributes {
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
Customer.init(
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
    tableName: 'Customers',
    paranoid: true,
  }
);

export default Customer;
