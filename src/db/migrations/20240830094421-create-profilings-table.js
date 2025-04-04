'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    await queryInterface.createTable('profilings', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      product_id: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      name: {
        type: Sequelize.STRING(50),
        allowNull: false
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      phone: {
        type: Sequelize.STRING(14),
        allowNull: true
      },
      mobile_no: {
        type: Sequelize.STRING(14),
        allowNull: false
      },
      address: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      city: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      state: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      country: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      zipcode: {
        type: Sequelize.STRING(10),
        allowNull: true
      },
      industry_type: {
        type: Sequelize.ENUM(
          'agriculture',
          'automotive',
          'banking',
          'construction',
          'consulting',
          'education',
          'energy',
          'finance',
          'government',
          'healthcare',
          'hospitality',
          'manufacturing',
          'media',
          'retail',
          'research',
          'staffing-and-recruiting',
          'information-technology',
          'transportation',
          'other'
        ),
        allowNull: true,
      },
      specify_other: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      employee_count: {
        type: Sequelize.STRING(15),
        allowNull: true,
      },
      company: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      department: {
        type: Sequelize.STRING(30),
        allowNull: true
      },
      designation: {
        type: Sequelize.STRING(30),
        allowNull: true
      },
      source: {
        type: Sequelize.STRING(30),
        allowNull: true
      },
      zipcode: {
        type: Sequelize.STRING(10),
        allowNull: true
      },
      status: {
        type: Sequelize.ENUM('pending', 'verified', 'unverified', 'convert'),
        allowNull: false,
        defaultValue: 'pending'
      },
      assigned_to: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      assigned_by: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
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
        allowNull: true,
        defaultValue: Sequelize.NOW
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: true,
        defaultValue: Sequelize.NOW
      },
      deletedAt: {
        type: Sequelize.DATE,
        allowNull: true
      }
    })

  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('profilings');
  }
};
