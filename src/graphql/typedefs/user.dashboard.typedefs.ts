import { gql } from 'graphql-tag';

export const UserDashboardTypeDefs = gql`

   input UserDashboardFilterInput {
      startDate: String
      endDate: String
      assignedTo: String
      assignedBy: String
      createdBy: String
      year: Int
      month: Int
      day: Int
      chartFrame: String
      module: String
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

    type pieChart {
       type: String
       labels: [String]
       data: LeadChartData
    }

    type totalLeads {
       total: Int
       won: Int
       loss: Int
       weekChart: leadChart
       monthChart: leadChart
       pieChart: pieChart
    }

   type ProfilingChartData {
      total: [Int]
      verified: [Int]
      unverified: [Int]
   }

   type profilingChart {
      type: String
      labels: [String]
      data: ProfilingChartData
    }

    type totalProfilings {
       total: Int
       verified: Int
       unverified: Int
       convert: Int
       weekChart: profilingChart
       monthChart: profilingChart
    }

    type totalFieldVisits {
       total: Int
       inProgress: Int
       cancelled: Int
       leadGenerated: Int
    }

   type CustomerChartData {
      total: [Int]
      active: [Int]
      inactive: [Int]
      blacklisted: [Int]
   }

   type customerChart {
      type: String
      labels: [String]
      data: CustomerChartData
    }

    type totalCustomers {
       total: Int
       active: Int
       inactive: Int
       blacklisted: Int
       weekChart: customerChart
       monthChart: customerChart
    }

    type ticketChartData {
      total: [Int]
      open: [Int]
      closed: [Int]
      inProgress: [Int]
    }
    type anonTicketsChart {
      type: String
      labels: [String]
      data: ticketChartData
    }

    type anonTickets {
       total: Int
       open: Int
       closed: Int
       inProgress: Int
       priority: priority
       weekChart: anonTicketsChart
       monthChart: anonTicketsChart
    }

    type subTicketsChart {
      type: String
      labels: [String]
      data: ticketChartData
    }

    type subTickets {
       total: Int
       open: Int
       closed: Int
       inProgress: Int
       priority: priority
       weekChart: subTicketsChart
       monthChart: subTicketsChart
    }

    type prodTicketsChart {
      type: String
      labels: [String]
      data: ticketChartData
    }

    type prodTickets {
       total: Int
       open: Int
       closed: Int
       inProgress: Int
       priority: priority
       weekChart: prodTicketsChart
       monthChart: prodTicketsChart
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
