import { gql } from 'graphql-tag';

export const DashboardTypeDefs = gql`

    type Dashboard {
        totalLeads: Int
        leadsWon: Int
        leadsLost: Int
        newCustomers: Int
        returningCustomers: Int
        totalVendors: Int
        activeVendors: Int
        inactiveVendors: Int
        totalCustomers: Int
        totalVerifiedData: Int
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