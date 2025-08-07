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
        official_phone: String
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
        data: [Vendor!]
    }

    input VendorInput {
        company: String!
        company_type: String
        business_type: String
        associated_oem: String
        pan_no: String
        msme: String
        gst_no: String
        cin_no: String
        official_phone: String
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
     input VendorFilterInput {
        company: String!
        company_type: String
        business_type: String
        associated_oem: String
        pan_no: String
        msme: String
        gst_no: String
        cin_no: String
        official_phone: String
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
        status: STATUS,
        createdBy: String
    }   

    input ChangeStatusInput {
        id: ID!
        status: STATUS!
    }

    extend type Mutation {
        create(data: VendorInput): Vendor!
        update(id: ID!, data: VendorInput): Vendor!
        changeStatus(id: ID!, data: ChangeStatusInput!): Vendor!
        delete(id: ID!): Vendor!
    }

    extend type Query{
        vendors(limit: Int, offset: Int, search: String, filter: VendorFilterInput): VendorsPaginated!
        vendor(id: ID!): Vendor
    }
`;
