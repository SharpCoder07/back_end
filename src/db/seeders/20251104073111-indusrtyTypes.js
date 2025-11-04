'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'industry_types',
      [
        { name: 'agriculture', status: 'active' },
        { name: 'automotive', status: 'active' },
        { name: 'banking', status: 'active' },
        { name: 'construction', status: 'active' },
        { name: 'consulting', status: 'active' },
        { name: 'education', status: 'active' },
        { name: 'energy', status: 'active' },
        { name: 'finance', status: 'active' },
        { name: 'government', status: 'active' },
        { name: 'healthcare', status: 'active' },
        { name: 'hospitality', status: 'active' },
        { name: 'information-technology', status: 'active' },
        { name: 'manufacturing', status: 'active' },
        { name: 'media', status: 'active' },
        { name: 'research', status: 'active' },
        { name: 'retail', status: 'active' },
        { name: 'staffing-and-recruiting', status: 'active' },
        { name: 'transportation', status: 'active' },
      ],
      { ignoreDuplicates: true }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('industry_types', null, {});
  },
};
