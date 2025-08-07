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

export const LeadAllowedFields = ['name', 'email', 'phone', 'company', 'value', 'city', 'state', 'country', 'address', 'zipcode', 'department', 'designation', 'website', 'source', 'status','created_by','assigned_by','assigned_to', 'product_id', 'unassigned'];
export const ProfilingAllowedFields = ['name', 'email', 'phone','mobile_no', 'company', 'city', 'state', 'country', 'address', 'zipcode', 'description', 'source', 'status', 'department', 'designation','created_by','assigned_by','assigned_to', 'product_id', 'unassigned', 'industry_type'];
export const CustomerAllowedFields = ['company', 'gst_no', 'phone', 'official_email', 'website', 'currency', 'address', 'city', 'state', 'zipcode', 'country', 'specify_other', 'industry_type', 'employee_count', 'created_by', 'status', 'product_id'];
export const ProductAllowedFields = ["name", "category_id", "type", "quantity", "sku", "identification_code", "display_price", "selling_price", "image", "weight", "description", "in_stock", "tags", "status"];
export const CategoryAllowedFields = ["name", "description", "status", "type"];
export const PlanAllowedFields = ["name", "description", "status", "price", "level", "duration", "is_billing_cycle", "no_of_tickets", "label"];
export const GroupAllowedFields = ['label', 'name', 'status', 'description'];
export const CheckListAllowedFields = ['name', 'description', 'status', 'group_id', 'created_by'];
export const EmployeeAllowedFields = ['first_name', 'last_name', 'gender', 'department', 'designation','phone'];
export const TaskAllowedFields = ['subject', 'start_date', 'due_date', 'type', 'description', 'priority', 'status', 'related_to', 'created_by', 'company_id'];
export const UserAllowedFields = ['name', 'email', 'phone', 'status'];
export const RoleAllowedFields = ['name', 'label'];
export const FeedbackAllowedFields = ['feedback', 'rating'];
export const FeedbackLinkAllowedFields = ['link', 'status'];

// export const SubscriptionAllowedFields = ['customer_id', 'plan_id', 'start_date', 'end_date', 'status', 'description'];
export const SubscriptionTicketAllowedFields = ['ticket_no', 'checklist_id', 'assigned_to', 'assigned_by', 'status', 'description', 'title', 'priority', 'created_by'];
export const ProductTicketAllowedFields = ['ticket_no', 'customer_product_id', 'title', 'reference_ticket', 'assigned_to', 'assigned_by', 'status', 'description', 'priority', 'customer_id', 'unassigned','created_by'];
export const AnonymousTicketAllowedFields = ['ticket_no', 'product_id', 'title', 'assigned_to', 'assigned_by', 'status', 'description', 'priority', 'customer_id', 'unassigned','created_by', 'type'];
export const CustomerProductAllowedFields  = ['product_id', 'customer_id', 'product_type', 'quantity', 'start_date', 'expiry_date', 'invoice_no', 'status'];
export const SystemLogsAllowedFields = ['type', 'action', 'actioned_by', 'message'];
export const FieldVisitAllowedFields = ['customer_id', 'assigned_to', 'assigned_by','created_by', 'visit_date', 'origin', 'destination', 'status', 'remark', 'customer_id', 'contact_person_name', 'contact_person_number', 'contact_person_email', 'image', 'purpose'];
export const TechVisitAllowedFields = ['ticket_id', 'remark', 'visited_at', 'destination', 'approved_by', 'type_id', 'type'];
export const VisitExpenseAllowedFields = ['amount', 'travelled_by', 'is_approved'];
