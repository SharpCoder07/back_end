import { Expose, Type, Exclude } from 'class-transformer';
import { CompanyDto } from '../company/company.dto';
import { STATUS } from '../../utils/enum.data';
import { BaseDto } from '../base.dto';
import { RoleDto } from '../roles/role.dto';
import { PermissionDto } from '../permissions/permission.dto';

export class UserDto extends BaseDto{
    @Expose()
    id!: number | string;

    @Expose()
    company_id?:number

    @Expose()
    name?:string

    @Expose()
    email?:string

    @Expose()
    phone?:string

    @Expose()
    avatar?:string  

    @Exclude()
    password?:string

    @Exclude()
    otp?:string

    @Exclude()
    remember_token?: string    

    @Expose()
    status?: STATUS

    @Exclude()
    verification_code?: string 

    @Expose()
    is_verified?: boolean

    @Exclude()
    verifiedAt?:Date

    @Expose()
    is_super_admin?: boolean

    @Expose()
    @Type(() => CompanyDto)
    company?: CompanyDto;

    @Expose()
    @Type(() => RoleDto)
    roles?: RoleDto[];

    @Expose()
    @Type(() => PermissionDto)
    permissions?: PermissionDto[]
}