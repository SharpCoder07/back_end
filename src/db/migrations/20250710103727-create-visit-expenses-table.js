'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('visit_expenses', {
       id: {
         allowNull: false,
         autoIncrement: true,
         primaryKey: true,
         type: Sequelize.INTEGER
       },
       type_id: {
         allowNull: false,
         type: Sequelize.INTEGER,
         onDelete: 'CASCADE'  
       },
       type: {
         allowNull: false,
         type: Sequelize.STRING(50)
       },
       amount: {
         allowNull: false,
         type: Sequelize.INTEGER
       },
       bill_image: {
         allowNull: true,
         type: Sequelize.STRING(255)
       },
       travelled_by: {
         allowNull: false,
         type: Sequelize.STRING(150)
       },
       is_approved: {
         allowNull: true,
         type: Sequelize.BOOLEAN,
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
    await queryInterface.dropTable('visit_expenses');
  }
};
