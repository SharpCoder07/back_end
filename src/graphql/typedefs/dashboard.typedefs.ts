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
    type CustomerPieChart {
        label: [String!]!
        value: [Int!]!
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
        customerPieChartData: [CustomerPieChart!]!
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