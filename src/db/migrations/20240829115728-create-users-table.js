'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

     await queryInterface.createTable('users', {
        id:{
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          type: Sequelize.INTEGER
        },
        company_id:{
          allowNull: false,
          type: Sequelize.INTEGER,
          references: { model: 'companies', key: 'id' }
        },
        emp_id: {
          allowNull: true,
          type: Sequelize.INTEGER,
          comment: "Employee ID"
        },
        name: {
          allowNull: false,
          type: Sequelize.STRING(100)
        },
        email: {
          allowNull: false,
          type: Sequelize.STRING(100),
          unique: true,
        },
        phone: {
          allowNull: false,
          type: Sequelize.STRING(16),
        },
        company_phone: {
          allowNull: true,
          type: Sequelize.INTEGER,
        },
        ext: {
          allowNull: true,
          type: Sequelize.STRING(16),
        },
        doj: {
          allowNull: true,
          type: Sequelize.DATE,
          comment: "Date of Joining"
        },
        dob: {
          allowNull: true,
          type: Sequelize.DATE,
          comment: "Date of Birth"
        },
        dol: {
          allowNull: true,
          type: Sequelize.DATE,
          comment: "Date of Leaving"
        },
        avatar: {
          allowNull: true,
          type: Sequelize.STRING(200),
        },
        password: {
          allowNull: false,
          type: Sequelize.STRING(100)
        },
        otp: {
          allowNull: true,
          type: Sequelize.STRING(8)
        },
        remember_token:{
          allowNull:true,
          type: Sequelize.STRING(100),
        },
        status:{
          allowNull:false,
          type: Sequelize.ENUM('active', 'inactive'),
          defaultValue: 'inactive'
        },   
        verification_code:{
          allowNull:true,
          type: Sequelize.STRING(100),
        },
        is_verified:{
          allowNull:true,
          type: Sequelize.BOOLEAN(),
          defaultValue: false
        },
        department_id:{
          allowNull: true,
          type: Sequelize.INTEGER,
          references: { model: 'departments', key: 'id' }
        },
        designation_id:{
          allowNull: true,
          type: Sequelize.INTEGER,
          references: { model: 'designations', key: 'id' }
        },
        verifiedAt: {
          allowNull: true,
          type: Sequelize.DATE,
        },
        is_super_admin:{
          allowNull:true,
          type: Sequelize.BOOLEAN(),
          defaultValue: false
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
          type: Sequelize.DATE,
        },
     });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
     await queryInterface.dropTable('users');
  }
};
