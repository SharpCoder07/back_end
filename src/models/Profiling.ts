// src/models/Profiling.ts
import { Model, DataTypes } from 'sequelize';
import { Sequelize } from 'sequelize';

const sequelize: Sequelize = require('../config/db');

class Profiling extends Model {
  public id!: number;
  public name!: string;
  public email!: string;
  public phone_no?: string;
  public mobile_no!: string;
  public address?: string;
  public city?: string;
  public state?: string;
  public country?: string;
  public company?: string;
  public department?: string;
  public designation?: string;
  public source?: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Profiling.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    phone_no: {
      type: DataTypes.STRING(14)
    },
    mobile_no: {
      type: DataTypes.STRING(14),
      allowNull: false
    },
    address: {
      type: DataTypes.STRING(255)
    },
    city: {
      type: DataTypes.STRING(50)
    },
    state: {
      type: DataTypes.STRING(50)
    },
    country: {
      type: DataTypes.STRING(50)
    },
    company: {
      type: DataTypes.STRING(255)
    },
    department: {
      type: DataTypes.STRING(255)
    },
    designation: {
      type: DataTypes.STRING(255)
    },
    source: {
      type: DataTypes.STRING(100)
    },
    createdAt: {
      allowNull: false,
      type: DataTypes.DATE
    },
    updatedAt: {
      allowNull: false,
      type: DataTypes.DATE
    }
  },
  {
    sequelize,
    tableName: 'profilings',
    timestamps: true,
  },
);

export default Profiling;