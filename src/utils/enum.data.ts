export enum STATUS{
    ACTIVE = 'active',
    INACTIVE = 'inactive'
}
export enum ACTION {
    CREATE = 'created',
    UPDATE = 'updated',
    DELETE = 'deleted',
    UPLOAD = 'uploaded'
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
    DELETE = 'delete',
    VIEW = 'view',
    UPLOAD = 'upload',
    ASSIGN = 'assign',
    CALL_LOG = 'call_log',
    CHANGE_STATUS = 'change_status',
}

export const MODULES = [
    'leads',
    'profilings',
    'subscriptions',
    'users',
    'roles',
    'departments',
    'designations',
    'products',
    'categories',
    'plans',
    'groups',
    'checklists',
    'companies',
    'employees',
    'customers',
    'tasks',
    'subscription_tickets',
    'product_tickets',
    'configurations',
    'auth',
    'replies',
    'feedbacks',
    'feedback_links'
]

export const LIMIT = 20
export const OFFSET = 0