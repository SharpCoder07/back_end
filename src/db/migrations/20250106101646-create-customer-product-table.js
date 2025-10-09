'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('customer_product', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      customer_id:
      {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'customers',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      billing_address_id:
      {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'billing_addresses',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      product_id:
      {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'products',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      parent_id:
      {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'customer_product',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      renewal_id:
      {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'customer_product',
          key: 'id'
        },
        onDelete: null,
        onUpdate: 'CASCADE'
      },
      quantity: {
        type: Sequelize.STRING(20),
        allowNull: true
      },
      status: {
        type: Sequelize.ENUM('active', 'inactive', 'renewed', 'expired'),
        allowNull: false,
        defaultValue: 'active'
      },
      stage: {
        type: Sequelize.ENUM('no-action', 'intent-received', 'lost', 'call-not-answered', 'upgrade', 'po-received', 'payment-received'),
        defaultValue: 'no-action',
        allowNull: true,
      },
      start_date: {
        type: Sequelize.DATE,
        allowNull: true
      },
      expiry_date: {
        type: Sequelize.DATE,
        allowNull: true
      },
      invoice_no: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      product_type: {
        type: Sequelize.ENUM('fresh', 'renewal', 'addon'),
        allowNull: true
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      domain_tenant: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      vendor: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      reason: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      payment_terms: {
        type: Sequelize.ENUM('daily', 'weekly', 'monthly', 'monthly_with_annual_commitment', 'quarterly', '6_months', 'annual', '2_years', '3_years', '5_years'),
        allowNull: true
      },
      created_by: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        index: true
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      deletedAt: {
        allowNull: true,
        type: Sequelize.DATE
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('customer_product');
  }
};
