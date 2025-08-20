'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('modules', [
      {
        name: 'configuration',
        label: 'Configuration',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'profiling',
        label: 'Profiling',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'lead',
        label: 'Lead',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'company',
        label: 'Company',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'task',
        label: 'Task',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'user',
        label: 'User',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'role',
        label: 'Role',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'permission',
        label: 'Permission',
        parent_id: null,
        status: 'active',

      }, {
        name: 'customer',
        label: 'Customer',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'customer_product',
        label: 'Customer Product',
        parent_id: null,
        status: 'active',
      },      
      {
        name: 'renewal',
        label: 'Renewal',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'customer_billing',
        label: 'Customer Billing',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'customer_shipping',
        label: 'Customer Shipping',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'customer_contact',
        label: 'Customer Contact',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'customer_subscription',
        label: 'Customer Subscription',
        parent_id: null,
        status: 'active',
      },

      {
        name: 'sale',
        label: 'Sale',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'product',
        label: 'Product',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'category',
        label: 'Category',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'product_ticket',
        label: 'Product Ticket',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'subscription_ticket',
        label: 'Subscription Ticket',
        parent_id: null,
        status: 'active',
      },      
      {
        name: 'anonymous_ticket',
        label: 'Anonymous Ticket',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'reply',
        label: 'Reply',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'system_log',
        label: 'System Log',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'call_log',
        label: 'Call Log',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'field_visit',
        label: 'Field Visit',
        parent_id: null,
        status: 'active',
      },
      {
        name: 'customer_category',
        label: 'Customer Category',
        parent_id: null,
        status: 'active',
      },
    ], {ignoreDuplicates: true});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('modules', null, {});
  }
};
