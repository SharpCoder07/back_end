'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Check if the "paymentTerms" configuration already exists
    const [existing] = await queryInterface.sequelize.query(
      `SELECT id FROM configurations WHERE name = 'paymentTerms'`
    );

    if (!existing.length) {
      await queryInterface.bulkInsert('configurations', [
        {
          name: 'paymentTerms',
          type: 'configurations',
          status: 'active',
          value: JSON.stringify([
            { name: '5 Years', value: '5_years' },
            { name: '3 Years', value: '3_years' },
            { name: '2 Years', value: '2_years' },
            { name: 'Annual', value: 'annual' },
            { name: '6 Months', value: '6_months' },
            { name: 'Quarterly', value: 'quarterly' },
            { name: 'Monthly with Annual Commitment', value: 'monthly_with_annual_commitment' },
            { name: 'Monthly', value: 'monthly' },
            { name: 'Weekly', value: 'weekly' },
            { name: 'Daily', value: 'daily' }
          ]),
        }
      ]);
    } else {
      console.log('✅ "paymentTerms" configuration already exists — skipping insert.');
    }
  },

  async down(queryInterface, Sequelize) {
    // Delete ALL records from configurations
    await queryInterface.bulkDelete('configurations', null, {});
  }
};
