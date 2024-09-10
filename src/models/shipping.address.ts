import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/db';
import Company from '../models/company';

interface ShippingAddressAttributes {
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

interface ShippingAddressCreationAttributes extends Optional<ShippingAddressAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

export class ShippingAddress extends Model<ShippingAddressAttributes, ShippingAddressCreationAttributes> implements ShippingAddressAttributes {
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

ShippingAddress.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  company_id: {
    type: DataTypes.INTEGER,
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
  modelName: 'ShippingAddress',
  tableName: 'shipping_addresses',
  timestamps: true,
  paranoid: true,
});

ShippingAddress.belongsTo(Company, { foreignKey: 'company_id', targetKey: 'id', as: 'company'});

export default ShippingAddress;
