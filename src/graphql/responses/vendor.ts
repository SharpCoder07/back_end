export interface User {
    id: string;
    name: string;
    email: string;
}

export enum STATUS {
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE",
    PENDING = "PENDING",
}
export interface Vendor {
    id: string;
    company: string
    company_type: string
    business_type: string
    associated_oem: string
    pan_no: string
    msme: string
    gst_no: string
    cin_no: string
    official_phone: string
    official_email: string
    website: string
    employee_count: string
    currency: string
    address: string
    city: string
    state: string
    zipcode: string
    country: string
    credit_limit: number
    payment_terms: string
    status: STATUS
    industry_type: string
    specify_other: string
    createdBy: User
    createdAt: Date
    updatedAt: Date
    deletedAt: Date
}
export interface VendorListResponse {
    total: number;
    filtered: number;
    pages: number;
    current: number;
    limit: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
    data: Vendor[];
}