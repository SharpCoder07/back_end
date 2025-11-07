export enum STATUS {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    BLACKLISTED = 'blacklisted',
}
export enum TYPE {
    SUBSCRIPTION = 'subscription',
    REGULAR = 'regular',
}
export enum ACTION {
    CREATE = 'created',
    UPDATE = 'updated',
    DELETE = 'deleted',
    UPLOAD = 'uploaded',
    ASSIGN = 'assigned',
    FVASSIGN = 'field_visit_assigned',
    CONVERT = 'converted',
    SEND_EMAIL = 'send_email',
    CHANGE_STATUS = 'change_status',
    BULK_UPDATE = 'bulk_update',
    STAGE_CHANGE = 'stage_change',
    APPROVE = 'approved',
    REJECT = 'rejected',
    COWORKER = 'coworker_assigned',
}
export enum DECISION {
    YES = 'yes',
    NO = 'no'
}
export enum GENDER {
    MALE = 'male',
    FEMALE = 'female',
    OTHER = 'other'
}

export enum PERMISSIONS {
    READ = 'read',
    WRITE = 'write',
    EDIT = 'edit',
    VIEW = 'view',
    IMPORT = 'import',
    ASSIGN = 'assign',
    CHANGE_FIELD = 'change_field',
    FV_ASSIGN = 'fv_assign',
    APPROVAL = 'approval',
}

export const MODULES = [
    'lead',
    'profiling',
    'subscription',
    'user',
    'role',
    'department',
    'designation',
    'product',
    'category',
    'plan',
    'group',
    'checklist',
    'company',
    'employee',
    'customer',
    'customer_product',
    'renewal',
    'task',
    'subscription_ticket',
    'product_ticket',
    'configuration',
    'auth',
    'reply',
    'feedback',
    'feedback_link',
    'field_visit',
    'tech_visit',
    'address',
    'sale',
    'purchase',
    'system_log',
    'call_log',
    'anonymous_ticket',
    'notification',
    'visit_expense',
    'customer_category',
    'vendor',
    'industry-type',
    'source'
]
export const LIMIT = 20
export const OFFSET = 0
export const SORT_BY = 'createdAt'
export const SORT_ORDER = 'DESC'

export enum GatePassStatus {
    Pending = 'Pending',
    Approved = 'Approved',
    Released = 'Released',
    Checked = 'Checked',
    Cancelled = 'Cancelled',
}

export enum ProductCategoryType {
    SUBSCRIPTION = 'subscription',
    REGULAR = 'regular',
}
export const CompanyType = [
    'llp',
    'limited',
    'private-limited',
    'sole-proprietorship',
    'other'
]

export const BusinessType = [
    'Distributor',
    'Sub-distributer',
    'OEM',
    'Reseller',
    'Aggregator',
    'Other'
]

export const EmployeeCount = [
    '1-10',
    '11-50',
    '51-200',
    '201-500',
    '501-1000',
    '1001-5000',
    '5001-10000',
    '10000+'
]

export const LeadAllowedFields = ['name', 'email', 'phone', 'company', 'value', 'city', 'state', 'country', 'address', 'zipcode', 'department', 'designation', 'website', 'source', 'status','created_by','assigned_by','assigned_to', 'product_id', 'tags'];
export const extraLeadFields = ['assignment_status', 'rescheduled_at', 'start_date', 'end_date', 'tags'];
export const ProfilingAllowedFields = ['name', 'email', 'phone','mobile_no', 'company', 'city', 'state', 'country', 'address', 'zipcode', 'description', 'source', 'status', 'department', 'designation','created_by','assigned_by','assigned_to', 'product_id', 'industry_type', 'tags'];
export const ExtraProflingFields = ['tags', 'assignment_status'];
export const CustomerAllowedFields = ['company', 'gst_no', 'phone', 'official_email', 'website', 'currency', 'address', 'city', 'state', 'zipcode', 'country', 'specify_other', 'industry_type', 'employee_count', 'created_by', 'status', 'product_id', 'tags', 'cust_cat_id'];
export const CustomerExtraFiterFields = ['product_id', 'tags'];
export const ProductAllowedFields = ["name", "category_id", "type", "quantity", "sku", "identification_code", "display_price", "selling_price", "image", "weight", "description", "in_stock", "tags", "status"];
export const CategoryAllowedFields = ["name", "description", "status", "type"];
export const CustomerCategoryAllowedFields = ["name", "status"];
export const PlanAllowedFields = ["name", "description", "status", "price", "level", "duration", "is_billing_cycle", "no_of_tickets", "label"];
export const GroupAllowedFields = ['label', 'name', 'status', 'description'];
export const CheckListAllowedFields = ['name', 'description', 'status', 'group_id', 'created_by'];
export const EmployeeAllowedFields = ['first_name', 'last_name', 'gender', 'department', 'designation','phone'];
export const TaskAllowedFields = ['subject', 'start_date', 'due_date', 'type', 'description', 'priority', 'status', 'related_to', 'created_by', 'company_id'];
export const UserAllowedFields = ['name', 'email', 'phone', 'status'];
export const RoleAllowedFields = ['name', 'label'];
export const FeedbackAllowedFields = ['feedback', 'rating'];
export const FeedbackLinkAllowedFields = ['link', 'status'];
export const VendorAllowedFields = ['company', 'gst_no', 'phone', 'official_email', 'website', 'currency', 'address', 'city', 'state', 'zipcode', 'country', 'specify_other', 'industry_type', 'employee_count', 'created_by', 'status', 'product_id', 'tags', 'cust_cat_id'];

// export const SubscriptionAllowedFields = ['customer_id', 'plan_id', 'start_date', 'end_date', 'status', 'description'];
export const SubscriptionTicketAllowedFields = ['ticket_no', 'checklist_id', 'assigned_to', 'assigned_by', 'status', 'description', 'title', 'priority', 'created_by'];
export const ProductTicketAllowedFields = ['ticket_no', 'customer_product_id', 'title', 'reference_ticket', 'assigned_to', 'assigned_by', 'status', 'description', 'priority', 'customer_id', 'unassigned','created_by'];
export const AnonymousTicketAllowedFields = ['ticket_no', 'product_id', 'title', 'assigned_to', 'assigned_by', 'status', 'description', 'priority', 'customer_id', 'unassigned','created_by', 'type'];
export const CustomerProductAllowedFields  = ['product_id', 'customer_id', 'billing_address_id', 'product_type', 'quantity', 'start_date', 'expiry_date', 'invoice_no', 'status'];
export const SystemLogsAllowedFields = ['type', 'action', 'actioned_by', 'message'];
export const FieldVisitAllowedFields = ['customer_id', 'assigned_to', 'assigned_by','created_by', 'visit_date', 'origin', 'destination', 'status', 'remark', 'customer_id', 'contact_person_name', 'contact_person_number', 'contact_person_email', 'image', 'purpose'];
export const TechVisitAllowedFields = ['ticket_id', 'remark', 'visited_at', 'destination', 'approved_by', 'type_id', 'type'];
export const VisitExpenseAllowedFields = ['amount', 'travelled_by', 'is_approved'];
export const IndustryTypeFields = ['industry_type', 'status'];
export const CompanyTypeFields = ['name', 'status'];
export const SourceFields = ['name', 'status'];
export const vendorAllowedFields = ['company', 'company_type', 'business_type', 'associated_oem', 'pan_no', 'msme', 'gst_no', 'cin_no', 'official_phone', 'official_email', 'website', 'employee_count', 'currency', 'address', 'city', 'state', 'zipcode', 'country', 'credit_limit', 'payment_terms', 'status', 'created_by', 'tags'];

//Filter Fields
export const vendorFilterFields = [
    {field: 'company', type: 'string', label: 'Company', query_type: 'like'},
    {field: 'company_type', type: 'string', label: 'Company Type', query_type: 'equal'},
    {field: 'business_type', type: 'string', label: 'Business Type', query_type: 'equal'},
    {field: 'associated_oem', type: 'string', label: 'Associated OEM', query_type: 'like'},
    {field: 'pan_no', type: 'string', label: 'PAN No', query_type: 'like'},
    {field: 'msme', type: 'string', label: 'MSME', query_type: 'like'},
    {field: 'gst_no', type: 'string', label: 'GST No', query_type: 'like'},
    {field: 'cin_no', type: 'string', label: 'CIN No', query_type: 'like'},
    {field: 'official_phone', type: 'string', label: 'Official Phone', query_type: 'like'},
    {field: 'official_email', type: 'string', label: 'Official Email', query_type: 'like'},
    {field: 'website', type: 'string', label: 'Website', query_type: 'like'},
    {field: 'employee_count', type: 'string', label: 'Employee Count', query_type: 'like'},
    {field: 'currency', type: 'string', label: 'Currency', query_type: 'equal'},
    {field: 'address', type: 'string', label: 'Address', query_type: 'like'},
    {field: 'city', type: 'string', label: 'City', query_type: 'like'},
    {field: 'state', type: 'string', label: 'State', query_type: 'like'},
    {field: 'zipcode', type: 'string', label: 'Zipcode', query_type: 'like'},
    {field: 'country', type: 'string', label: 'Country', query_type: 'like'},
    {field: 'credit_limit', type: 'number', label: 'Credit Limit', query_type: 'equal'},
    {field: 'payment_terms', type: 'string', label: 'Payment Terms', query_type: 'like'},
    {field: 'status', type: 'string', label: 'Status', query_type: 'equal', options: Object.values(STATUS) },
    {field: 'created_at', type: 'date', label: 'Created At', query_type: 'between'},
    {field: 'updated_at', type: 'date', label: 'Updated At', query_type: 'between'},
    {field: 'deleted_at', type: 'date', label: 'Deleted At', query_type: 'between' },
    {field: 'cretedBy.name', type: 'string', label: 'Created By Name', query_type: 'like', relation: 'createdBy'},
];

//Staus
export const leadStatus = ['call-done', 'follow-up', 'in-progress', 'invalid', 'loss', 'mail-done', 'no-action', 'on-hold', 'price-awaited', 'quotation-shared', 'won', 'open', 'enquiry-received'];
export const profilingStatus = ['pending', 'verified', 'convert', 'unverified'];
export const customerStatus = ['active', 'inactive', 'blacklisted'];