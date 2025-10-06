import { gql } from 'graphql-tag';

export const DashboardTypeDefs = gql`

    type LeadCount {
        source: String!
        counts: [Int!]!   # Counts per status
    }

     type ChartDataPoint {
        label: String!   # e.g., "Week 1"
        value: Int!      # value for that label
    }
    type WeeklyStatusCount {
        week: String!          # e.g., "Week 1"
        subscription: Int!
        perpetual: Int!
        active: Int!
        expired: Int!
        unpurchased: Int!
    }

    type Dashboard {
        totalLeads: Int
        leadsWon: Int
        leadsLost: Int
        leadStatuses: [String!]!
        leadCounts: [LeadCount!]!
        newCustomers: Int
        returningCustomers: Int
        totalVendors: Int
        activeVendors: Int
        inactiveVendors: Int
        totalCustomers: Int
        totalVerifiedData: Int
        weeklyLeadChartData: [ChartDataPoint!]!
        weeklyCustomerChartData: [ChartDataPoint!]!
        customerPieChartData: [WeeklyStatusCount!]!
    }

    input DashboardFilterInput {
        startDate: String
        endDate: String
        module: String
        status: String
    }

    extend type Query {
        dashboard(filter: DashboardFilterInput): Dashboard
    }
`;