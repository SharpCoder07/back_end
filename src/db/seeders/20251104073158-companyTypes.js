'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'company_types',
      [
        { name: 'llp', status: 'active' },
        { name: 'limited', status: 'active' },
        { name: 'private-limited', status: 'active' },
        { name: 'sole-proprietorship', status: 'active' },
        { name: 'other', status: 'active' },
      ],
      { ignoreDuplicates: true }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('company_types', null, {});
  },
};
