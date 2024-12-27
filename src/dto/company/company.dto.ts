import { Expose } from 'class-transformer';

export class CompanyDto {
    @Expose()
    id!: number;

    @Expose()
    company!: string;

    @Expose()
    phone!: string;
}