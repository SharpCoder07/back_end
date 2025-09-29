'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('vendors', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      company: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      company_type: {
        type: Sequelize.STRING(20),
        allowNull: true
      },
      business_type: {
        type: Sequelize.ENUM('Distributor', 'Sub-distributer', 'OEM', 'Reseller', 'Aggregator', 'Other'),
        allowNull: true,
        defaultValue: null,
      },
      associated_oem: {
        type: Sequelize.STRING(120),
        allowNull: true,
      },
      pan_no: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      msme: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      gst_no: {
        type: Sequelize.STRING(40),
        allowNull: true,
      },      
      cin_no: {
        type: Sequelize.STRING(40),
        allowNull: true,
      },
      official_phone: {
        type: Sequelize.STRING(14),
        allowNull: true,
      },
      official_email: {
        type: Sequelize.STRING(155),
        allowNull: true,
      },
      website: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      employee_count: {
        type: Sequelize.STRING(15),
        allowNull: true,
      },
      currency: {
        type: Sequelize.STRING(10),
        allowNull: true,
      },
      address: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      city: {
        type: Sequelize.STRING(60),
        allowNull: true,
      },
      state: {
        type: Sequelize.STRING(60),
        allowNull: true,
      },
      zipcode: {
        type: Sequelize.STRING(10),
        allowNull: true,
      },
      country: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      credit_limit: {
        type: Sequelize.DOUBLE,
        allowNull: true,
      },
      payment_terms: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM('active', 'inactive', 'blacklisted'),
        allowNull: false,
        defaultValue: 'inactive',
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
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      },
      deletedAt: {
        type: Sequelize.DATE,
        allowNull: true,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('vendors');
  }
};