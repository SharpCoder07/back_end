import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/db';
import Company from '../models/company';

interface BillingAddressAttributes {
  id: number;
  company_id: number;
  address: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
  status: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface BillingAddressCreationAttributes extends Optional<BillingAddressAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

export class BillingAddress extends Model<BillingAddressAttributes, BillingAddressCreationAttributes> implements BillingAddressAttributes {
  public id!: number;
  public company_id!: number;
  public address!: string;
  public city!: string;
  public state!: string;
  public country!: string;
  public zipcode!: string;
  public status!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

BillingAddress.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  company_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Company,
      key: 'id',
    }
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
  country: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  zipcode: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.TINYINT,
    allowNull: false,
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
  },
}, {
  sequelize,
  modelName: 'BillingAddress',
  tableName: 'billing_addresses',
  timestamps: true,
  paranoid: true,
});

BillingAddress.belongsTo(Company, { foreignKey: 'company_id', targetKey: 'id', as: 'company' });

export default BillingAddress;
