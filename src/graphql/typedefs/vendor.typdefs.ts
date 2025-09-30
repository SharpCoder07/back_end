import { gql } from 'graphql-tag';

export const vendorTypeDefs = gql`
    enum STATUS {
        active
        inactive
        blocked
    }
    enum SORT_ORDER {
        ASC
        DESC
    }
    type User {
        id: ID!
        name: String!
    }
    type Vendor {
        id: ID!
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
        industry_type: String
        specify_other: String
        createdBy: User
        createdAt: String
        updatedAt: String
        deletedAt: String
    }

    type VendorsPaginated {
        total: Int!
        filtered: Int!
        pages: Int!
        current: Int!
        limit: Int!
        hasNextPage: Boolean!
        hasPrevPage: Boolean!
        data: [Vendor!]
    }
    type VendorFieldValue {
        value: String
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
        industry_type: String
        specify_other: String
    }

    input VendorUpdateInput {
        company: String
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
        industry_type: String
        specify_other: String
    }

    input VendorFilterInput {
        company: String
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
        start_date: String
        end_date: String
    }   

    input ChangeStatusInput {
        status: STATUS!
    }

    extend type Mutation {
        create(data: VendorInput): Vendor!
        update(id: ID!, data: VendorUpdateInput): Vendor!
        changeStatus(id: ID!, data: ChangeStatusInput!): Vendor!
        delete(id: ID!): Boolean!
    }

    extend type Query{
        vendors(limit: Int, offset: Int, search: String, filter: VendorFilterInput, orderBy: String, sortOrder: SORT_ORDER): VendorsPaginated!
        vendorFieldValues(field: String, search: String, orderBy: String, sortOrder: SORT_ORDER): [VendorFieldValue]!
        vendor(id: ID!): Vendor
    }
`;
