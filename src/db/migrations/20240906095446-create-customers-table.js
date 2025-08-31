'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('customers', {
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
      gst_no: {
        type: Sequelize.STRING(40),
        allowNull: true,
      },
      country_code: {
        type: Sequelize.STRING(6),
        allowNull: true
      },
      phone: {
        type: Sequelize.STRING(18),
        allowNull: true,
      },
      official_email: {
        type: Sequelize.STRING(155),
        allowNull: false,
      },
      website: {
        type: Sequelize.STRING(255),
        allowNull: true,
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
      cin_number: {
        type: Sequelize.STRING(25),
        allowNull: true,
      },
      currency: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      is_admin_company: {
        type: Sequelize.ENUM('yes', 'no'),
        allowNull: false,
        defaultValue: 'no',
      },
      address: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      city: {
        type: Sequelize.STRING(60),
        allowNull: false,
      },
      state: {
        type: Sequelize.STRING(60),
        allowNull: false,
      },
      zipcode: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      country: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      source: {
        type: Sequelize.STRING(40),
        allowNull: true,
      },
      official_email: {
        type: Sequelize.STRING(155),
        allowNull: true,
      },
      linkedin_url: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      anniversary: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM('active', 'inactive', 'blacklisted'),
        allowNull: false,
        defaultValue: 'active',
      },
      tags: {
        type: Sequelize.STRING(255),
        allowNull: true,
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
      cust_cat_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
      deletedAt: {
        type: Sequelize.DATE,
        allowNull: true,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('customers');
  }
};