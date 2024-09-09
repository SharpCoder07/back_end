import { Model, DataTypes, Sequelize } from 'sequelize';

export class BillingAddress extends Model {
  public id!: number;
  public company_id!: number;
  public address!: string;
  public city!: string;
  public state!: string;
  public country!: string;
  public zipcode!: string;
  public createdAt!: Date;
  public updatedAt!: Date;

  static associate(models: any) {
    // Define associations here if needed
  }
}

export default (sequelize: Sequelize) => {
  BillingAddress.init({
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
    }
  }, {
    sequelize,
    modelName: 'BillingAddress',
    tableName: 'billing_addresses', // Ensure this matches your table name in the database
    timestamps: true,
  });

  return BillingAddress;
};
