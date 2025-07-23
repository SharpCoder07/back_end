import { gql } from 'graphql-tag';

export const vendorTypeDefs = gql`
    enum STATUS {
        ACTIVE
        INACTIVE
        BLOCKED
    }

    type Vendor {
        id: ID!
        company: String!
        company_type: String
        business_type: String
        associated_oem: String
        pan_no: String
        msme: String
        gst_no: String!
        cin_no: String
        phone: String
        official_email: String
        website: String
        employee_count: String
        currency: String
        address: String
        city: String
        state: String
        zipcode: String
        country: String
        credit_limit: Float
        payment_terms: String
        status: STATUS
        createdBy: String
        createdAt: String!
        updatedAt: String!
        deletedAt: String
    }

    type VendorsPaginated {
        total: Int!
        page: Int!
        limit: Int!        
        vendors: [Vendor!]!
    }

    input VendorInput {
        company: String!
        company_type: String
        business_type: String
        associated_oem: String
        pan_no: String
        msme: String
        gst_no: String!
        cin_no: String
        phone: String
        official_email: String
        website: String
        employee_count: String
        currency: String
        address: String
        city: String
        state: String
        zipcode: String
        country: String
        credit_limit: Float
        payment_terms: String
        status: STATUS
    }
    
    extend type Mutation {
        create(input: VendorInput): Vendor!
        update(id: ID!, input: VendorInput): Vendor!
        changeStatus(id: ID!, status: STATUS!): Vendor!
        delete(id: ID!): Vendor!
    }

    extend type Query{
        vendors(limit: Int, offset: Int): VendorsPaginated!
        vendor(id: ID!): Vendor
    }
`;
