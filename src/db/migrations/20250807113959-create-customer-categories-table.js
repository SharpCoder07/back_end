'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('customer_categories', {
       id: {
         allowNull: false,
         autoIncrement: true,
         primaryKey: true,
         type: Sequelize.INTEGER
       },
       name: {
         allowNull: false,
         type: Sequelize.STRING(100)
       },
       parent_id: {
         allowNull: true,
         type: Sequelize.INTEGER
       },
       icon: {
         allowNull: true,
         type: Sequelize.STRING(255)
       },
       type: {
         allowNull: true,
         type: Sequelize.STRING(60)
       },
       status: {
         allowNull: false,
         type: Sequelize.ENUM('active', 'inactive'),
         defaultValue: 'active'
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

  async down (queryInterface, Sequelize) {
   
    await queryInterface.dropTable('customer_categories');
  }
};
