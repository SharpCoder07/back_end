import { gql } from 'graphql-tag';

export const DashboardTypeDefs = gql`

    type Dashboard {
        totalLeads: Int
        totalVendors: Int
        totalCustomers: Int
        totalVerifiedData: Int
    }

    extend type Query {
        getDashboardData: Dashboard
    }
`;