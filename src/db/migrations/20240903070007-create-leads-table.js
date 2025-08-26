'use strict';

const { DataTypes } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('leads', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER
      },
      product_id: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      name: {
        type: DataTypes.STRING(50),
        allowNull: false
      },
      email: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      country_code: {
        type: DataTypes.STRING(6),
        allowNull: true
      },
      phone: {
        type: DataTypes.STRING(18),
        allowNull: true
      },
      company: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      company_type: {
        type: Sequelize.STRING(20),
        allowNull: true
      },
      address: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      city: {
        type: DataTypes.STRING(50),
        allowNull: true
      },
      state: {
        type: DataTypes.STRING(50),
        allowNull: true
      },
      country: {
        type: DataTypes.STRING(50),
        allowNull: true
      },
      zipcode: {
        type: DataTypes.STRING(10),
        allowNull: true
      },
      employee_count: {
        type: Sequelize.STRING(15),
        allowNull: true,
      },
      value: {
        type: DataTypes.STRING(50),
        allowNull: true
      },
      tags: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      status: {
        type: DataTypes.ENUM('call-done', 'follow-up', 'in-progress', 'invalid', 'loss', 'mail-done', 'no-action', 'on-hold', 'price-awaited', 'quotation-shared', 'won', 'open'),
        allowNull: false,
        defaultValue: 'in-progress'
      },
      source: {
        type: DataTypes.STRING(100),
        allowNull: true
      },
      designation: {
        type: DataTypes.STRING(30),
        allowNull: true
      },
      department: {
        type: DataTypes.STRING(30),
        allowNull: true
      },
      website: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      lastContact: {
        type: DataTypes.DATE,
        allowNull: true
      },
      assigned_to: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        index: true
      },
      assigned_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        index: true
      },
      fv_assigned_to: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      fv_assigned_by: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      description: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      reason: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      bom: {
        type: DataTypes.STRING(20),
        allowNull: true
      },
      linkedin_url: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      created_by: {
        type: DataTypes.INTEGER,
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
        type: DataTypes.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
        allowNull: false,
        type: DataTypes.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      deletedAt: {
        allowNull: true,
        type: DataTypes.DATE
      }
    });
  },

  async down(queryInterface, Sequelize) {

    await queryInterface.dropTable('leads');
  }
};
