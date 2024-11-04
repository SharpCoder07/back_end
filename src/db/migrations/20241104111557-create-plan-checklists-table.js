'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('plan_checklists', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      plan_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'plans', key: 'id' }
      },
      checklist_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'checklists', key: 'id' }
      }
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('plan_checklists');
  }
};
