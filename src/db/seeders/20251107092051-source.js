'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'source',
      [
        { name: 'broadline', status: 'active' },
        { name: 'cold-call', status: 'active' },
        { name: 'company', status: 'active' },
        { name: 'field-sales-calling', status: 'active' },
        { name: 'indiamart', status: 'active' },
        { name: 'mail', status: 'active' },
        { name: 'mailer', status: 'active' },
        { name: 'microsoft', status: 'active' },
        { name: 'old-client', status: 'active' },
        { name: 'other', status: 'active' },
        { name: 'pre-sale', status: 'active' },
        { name: 'referral', status: 'active' },
        { name: 'social-media', status: 'active' },
        { name: 'field-visit', status: 'active' },
        { name: 'warm-call', status: 'active' },
        { name: 'website', status: 'active' },
      ],
      { ignoreDuplicates: true }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('source', null, {});
  },
};
