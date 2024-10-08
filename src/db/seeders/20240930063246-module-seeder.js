'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('modules', [
      {
        name: 'Profiling',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'Leads',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'Companies',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'Tasks',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'Create Lead',
        parent_id: 2,
        status: 'active',
      },
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('modules', null, {});
  }
};
