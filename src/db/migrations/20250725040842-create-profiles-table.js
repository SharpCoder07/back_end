'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   
    await queryInterface.createTable('profiles', {
       id: {
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          type: Sequelize.INTEGER
        },
       user_id: {
          allowNull: false,
          type: Sequelize.INTEGER,
          references: { model: 'users', key: 'id' }
        },
        emp_id: {
          allowNull: true,
          type: Sequelize.STRING(16),
        },
        company_phone: {
          allowNull: true,
          type: Sequelize.STRING(16),
        },
        ext: {
          allowNull: true,
          type: Sequelize.STRING(16),
          comment: "Extension number"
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

    await queryInterface.dropTable('profiles');
  }
};
