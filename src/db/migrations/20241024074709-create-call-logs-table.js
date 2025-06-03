'use strict';

const { type } = require('os');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('call_logs', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      type: {
        type: Sequelize.STRING(40),
        allowNull: false,
        comment: 'modules: profilings, leads etc.'
      },
      type_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        index: true,
        comment: 'modules: profilings, leads etc. record id'
      },
      status: {
        type: Sequelize.ENUM('connected', 'disconnected', 'not_reachable', 'invalid_no'),
        allowNull: true,
      },
      feedback_type: {
        type: Sequelize.ENUM('positive', 'negative'),
        allowNull: true,
        comment: 'positive, negative'
      },
      response: {
        type: Sequelize.ENUM('interested', 'not_interested', 'price_issue', 'compliance_issue'),
        allowNull: true,
        comment: 'interested, not_interested, price_issue, compliance_issue'
      },
      remarks: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      rescheduled_at: {
        type: Sequelize.DATE,
        allowNull: true
      },
      called_by: {
        type: Sequelize.INTEGER,
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
        allowNull: true 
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
    await queryInterface.dropTable('call_logs');
  }
};
