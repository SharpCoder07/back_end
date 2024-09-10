import { Model, DataTypes, Sequelize } from 'sequelize';

export class ShippingAddress extends Model {
  name!: string;
    id: any;

  static associate(models: any) {
    // define association here
  }
}

export default (sequelize: Sequelize) => {
  ShippingAddress.init({
    company_id: {
      type: DataTypes.INTEGER
    },
    address: {
      type: DataTypes.STRING
    },
    city: {
      type: DataTypes.STRING
    },
    state: {
      type: DataTypes.STRING
    },
    country: {
      type: DataTypes.STRING
    },
    zipcode: {
      type: DataTypes.STRING
    }
  }, {
    sequelize,
    modelName: 'ShippingAddress'
  });

  return ShippingAddress;
};
