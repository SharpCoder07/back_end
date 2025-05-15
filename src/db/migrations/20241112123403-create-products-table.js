'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('products', { 
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      category_id: {
        allowNull: true,
        type: Sequelize.INTEGER,
        references: {
          model: 'categories',
          key: 'id'
        },
        onDelete: 'CASCADE'
      },
      name: {
        allowNull: false,
        type: Sequelize.STRING(255),
      },
      quantity: {
        allowNull: true,
        type: Sequelize.INTEGER
      },
      sku: {
        allowNull: false,
        unique: true,
        type: Sequelize.STRING(50)
      },
      type: {
        allowNull: true,
        type: Sequelize.ENUM('product', 'service')
      },
      identification_code: {
        allowNull: true,
        type: Sequelize.STRING(40),
        comment: "Whether it is HSN Or SAC code"
      },
      display_price : {
        allowNull:true,
        type: Sequelize.STRING(10)
      },
      selling_price : {
        allowNull:true,
        type: Sequelize.STRING(10)
      },
      image: {
        allowNull:true,
        type: Sequelize.JSON
      },
      weight: {
        allowNull: true,
        type: Sequelize.STRING(10)
      },
      description: {
        allowNull: true,
        type: Sequelize.STRING(255)
      },
      tags: {
        allowNull: true,
        type: Sequelize.JSON(255)
      },
      in_stock: {
        allowNull: true,
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      status: {
        allowNull: false,
        type: Sequelize.ENUM('drafted', 'published'),
        defaultValue: 'drafted'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      },
      deletedAt: {
        allowNull: true,
        type: Sequelize.DATE
      }
     });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('products');
  }
};
