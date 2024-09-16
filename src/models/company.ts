import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/db';
import { BillingAddress } from './billing.address';
import { ShippingAddress } from './shipping.address';
import { Department } from './department';
import { Designation } from './designation';

interface CompanyAttributes {
  id: number;
  company: string;
  vatNumber: string | null;
  phone: string;
  website: string | null;
  groups: string | null;
  currency: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  is_admin_company: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface CompanyCreationAttributes extends Optional<CompanyAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

export class Company extends Model<CompanyAttributes, CompanyCreationAttributes> implements CompanyAttributes {
  public id!: number;
  public company!: string;
  public vatNumber!: string | null;
  public phone!: string;
  public website!: string | null;
  public groups!: string | null;
  public currency!: string;
  public address!: string;
  public city!: string;
  public state!: string;
  public zipCode!: string;
  public country!: string;
  public is_admin_company!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// Initialize Company model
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
      allowNull: true,
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    website: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    groups: {
      type: DataTypes.STRING,
      allowNull: true,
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
    is_admin_company: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'Company',
    tableName: 'companies',
    timestamps: true,  // Sequelize automatically manages `createdAt` and `updatedAt`
  }
);

Company.hasMany(BillingAddress, {
  foreignKey: 'company_id',
  as: 'billingAddresses',
});
BillingAddress.belongsTo(Company, {
  foreignKey: 'company_id',
  as: 'company',
});
Company.hasMany(ShippingAddress, {
  foreignKey: 'company_id',
  as: 'shippingAddresses',
});
ShippingAddress.belongsTo(Company, {
  foreignKey: 'company_id',
  as: 'company',
});
Company.hasMany(Department, {
  foreignKey: 'company_id',
  as: 'departments',
});
Department.belongsTo(Company, {
  foreignKey: 'company_id',
  as: 'company',
});
Company.hasMany(Designation, {
  foreignKey: 'company_id',
  as: 'designations',
});
Designation.belongsTo(Company, {
  foreignKey: 'company_id',
  as: 'company',
});
export default Company;
