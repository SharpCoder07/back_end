import { gql } from 'graphql-tag';

export const UserDashboardTypeDefs = gql`

   input UserDashboardFilterInput {
      startDate: String
      endDate: String
      assignedTo: String
      assignedBy: String
      createdBy: String
   }

    type LeadChartData {
      total: [Int]
      won: [Int]
      loss: [Int]
   }

   type leadChart {
      type: String
      labels: [String]
      data: LeadChartData
    }

    type totalLeads {
       total: Int
       won: Int
       loss: Int
       chart: leadChart
    }

    type totalProfilings {
       total: Int
       verified: Int
       unverified: Int
       convert: Int
    }

    type totalFieldVisits {
       total: Int
       inProgress: Int
       cancelled: Int
       leadGenerated: Int
    }

    type totalCustomers {
       total: Int
       active: Int
       inactive: Int
       blacklisted: Int
    }

    type anonTickets {
       total: Int
       open: Int
       closed: Int
       inProgress: Int
       priority: priority
    }

    type subTickets {
       total: Int
       open: Int
       closed: Int
       inProgress: Int
       priority: priority
    }

    type prodTickets {
       total: Int
       open: Int
       closed: Int
       inProgress: Int
       priority: priority
    }

    type priority {
       high: Int
       low: Int
       medium: Int
    }

    type UserDashboard {
        profilings: totalProfilings
        leads: totalLeads
        customers: totalCustomers
        fieldVisits: totalFieldVisits
        anonTickets: anonTickets
        subTickets: subTickets
        prodTickets: prodTickets
    }

    type Query {
        userDashboard(id: ID, filter: UserDashboardFilterInput!): UserDashboard
    }
`;
