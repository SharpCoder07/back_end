import { gql } from 'graphql-tag';

export const UserDashboardTypeDefs = gql`

    type UserDashboard {
        anonTicketsAssignedTo: Int
        anonTicketsAssignedBy: Int
        anonTicketsCreated: Int
        subTicketsAssignedTo: Int
        subTicketsAssignedBy: Int
        subTicketsCreated: Int
        prodTicketsAssignedTo: Int
        prodTicketsAssignedBy: Int
        prodTicketsCreated: Int
        callsMadeByYou: Int
        customersCreatedByYou: Int
        customerOrdersCreatedByYou: Int
        fieldVisitsCreatedByYou: Int
        fieldVisitsAssignedToYou: Int
        fieldVisitsAssignedByYou: Int
        leadsCreatedByYou: Int
        leadsAssignedToYou: Int
        leadsAssignedByYou: Int
        leadFieldVisitsAssignedToYou: Int
        leadFieldVisitsAssignedByYou: Int
        profilingsCreatedByYou: Int
        profilingsAssignedToYou: Int
        profilingsAssignedByYou: Int
        profilingFieldVisitsAssignedToYou: Int
        profilingFieldVisitsAssignedByYou: Int
        repliesOnProductTicketsByYou: Int
        repliesOnSubTicketsByYou: Int
        repliesOnAnonTicketsByYou: Int
        tasksCreatedByYou: Int
        totalLeads: Int
        leadsWon: Int
        leadsLost: Int
    }

    input UserDashboardFilterInput {
        startDate: String
        endDate: String
    }

    type Query {
        userDashboard(id: ID, filter: UserDashboardFilterInput!): UserDashboard
    }
`;
