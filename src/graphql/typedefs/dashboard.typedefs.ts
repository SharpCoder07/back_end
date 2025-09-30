import { gql } from 'graphql-tag';

export const DashboardTypeDefs = gql`

    type Dashboard {
        totalLeads: Int
        totalVendors: Int
        totalCustomers: Int
        totalVerifiedData: Int
    }

    input DashboardFilterInput {
        fromDate: String
        toDate: String
        module: String
        status: String
    }

    extend type Query {
        dashboard(filter: DashboardFilterInput): Dashboard
    }
`;