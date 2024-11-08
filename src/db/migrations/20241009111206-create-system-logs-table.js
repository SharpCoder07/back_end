'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
     await queryInterface.createTable('system_logs', {
       id: { 
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
       },
       actioned_by: {
        type: Sequelize.INTEGER,
        references: {
          model: 'users',
          key: 'id'
        },
        allowNull: false
       },
       type_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        index: true
       },
       data: {
        type: Sequelize.JSON,
        allowNull: true,
       },
       type: {
        type: Sequelize.STRING(40),
        allowNull: true
       },
       action: {
        type: Sequelize.STRING(60),
        allowNull: true
       },
       ip_address: {
        type: Sequelize.STRING(40),
        allowNull: true
       },
       user_agent: {
        type: Sequelize.STRING(255),
        allowNull: true
       },
       message: {
        type: Sequelize.STRING(255),
        allowNull: true
       },
       createdAt: {
        type: Sequelize.DATE,
        allowNull: false
       },
       updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
       },
       deletedAt: {
        type: Sequelize.DATE,
        allowNull: true
       }
      });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('system_logs');
  }
};
