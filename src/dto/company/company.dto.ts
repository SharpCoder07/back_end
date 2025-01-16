import { Expose } from 'class-transformer';

export class CompanyDto {
    @Expose()
    id!: number;

    @Expose()
    name?: string;

    @Expose()
    phone?: string;

    @Expose()
    is_admin_company!: string;
}