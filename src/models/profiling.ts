// src/models/Profiling.ts
import {  DataTypes, Model } from 'sequelize';

import sequelize from '../config/database'; // Make sure this import points to your configured Sequelize instance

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
  public product_name?: string;
  public assigned_to?: number;
  public assigned_by?: number;
  public zipcode?: string;

  public readonly created_at!: Date;
  public readonly updated_at!: Date;
  status!: string;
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
    status: {
      type: DataTypes.ENUM('pending', 'verified'),
      allowNull: false,
      defaultValue: 'pending'
    },
    product_name: {
      type: DataTypes.STRING(100),
      allowNull:true
    },
    assigned_to: {
      type: DataTypes.INTEGER
    },
    assigned_by: {
      type: DataTypes.INTEGER
    },
    zipcode: {
      type: DataTypes.STRING(10)
    },
    created_at: {
      allowNull: false,
      type: DataTypes.DATE
    },
    updated_at: {
      allowNull: true,
      type: DataTypes.DATE
    }
  },
  {
    sequelize,
    tableName: 'profilings',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at',
    paranoid: true
  },
);

export default Profiling;