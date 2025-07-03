'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('permissions', [
      {
        name: 'write',
        parent_id: null,
      },
      {
        name: 'read',
        parent_id: null,
      },
      {
        name: 'edit',
        parent_id: null,
      },
      {
        name: 'view',
        parent_id: null,
      },
      {
        name: 'import',
        parent_id: null,
      },
      {
        name: 'assign',
        parent_id: null,
      },
      {
        name: 'change_field',
        parent_id: null,

      },
      {
        name: 'fv_assign',
        parent_id: null,

      },      
      {
        name: 'approval',
        parent_id: null,

      },
    ], {ignoreDuplicates: true});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('permissions', null, {});
  }
};
