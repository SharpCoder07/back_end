import { IsNotEmpty, IsOptional, IsString, IsEmail, MinLength, IsNumberString, MaxLength, IsIn, IsNumber, IsEnum, IsArray, IsUrl, ArrayNotEmpty } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import User from "../../models/user";
import { Transform } from "class-transformer";

export class CreateLeadDto {
    @IsNotEmpty({ message: 'The name field is required.' })
    @MinLength(3, { message: 'The name must be at least 3 characters.' })
    @MaxLength(50, { message: 'The name must be less than 50 characters.' })
    name?: string;

    @IsEmail()
    @MaxLength(255, { message: 'The email must be less than 255 characters.' })
    @IsNotEmpty({ message: 'The email field is required.' })
    @IsString()
    email?: string;

    @IsOptional()
    @Transform(({ value }) => value === '' ? undefined : value)
    @MaxLength(6, { message: 'Country code must be 6 characters maximum' })
    country_code!: string;

    @IsOptional()
    @IsNumberString({}, { message: 'Mobile number must contain only digits.' })
    phone?: string;

    @IsString()
    @IsNotEmpty({ message: 'The company name field is required.' })
    @MaxLength(255, { message: 'The company name must be less than 255 characters.' })
    company?: string;

    @IsString()
    @IsNotEmpty({ message: 'The company type field is required.' })
    @Transform(({ value }) => value === '' ? undefined : value)
    @MaxLength(20, { message: 'The GST number must be less than 20 characters.' })
    @IsEnum(['llp', 'limited', 'private-limited', 'sole-proprietorship', 'other'], { message: 'The company type must be llp, limited, private-limited, sole-proprietorship.' })
    company_type?: string;

    @IsString()
    @IsNotEmpty({ message: 'The source field is required.' })
    @MaxLength(100, { message: 'The source must be less than 100 characters.' })
    @IsEnum(["broadline", "cold-call", "company", "field-sales-calling", "indiamart", "mail", "mailer", "microsoft", "old-client", "other", "pre-sale", "referral", "social-media", "field-visit", "warm-call", "website",], { message: 'The source must be broadline, cold-call, company, field-sales-calling, indiamart, mail, mailer, microsoft, old-client, other, pre-sale, referral, social-media, field-visit, warm-call, website, other.' })
    source?: string;

    @IsOptional()
    tags?: number[];

    @IsString()
    @IsOptional()
    @MaxLength(50, { message: 'The value must be less than 50 characters.' })
    value?: string;

    @IsOptional()
    lastContact?: string;

    @IsString()
    @IsOptional()
    @MaxLength(255, { message: 'The address must be less than 255 characters.' })
    address?: string;

    @IsString()
    @IsOptional()
    @MaxLength(6, { message: 'The zipcode must be less than 6 characters.' })
    zipcode?: string;

    @IsString()
    @IsOptional()
    @MaxLength(50, { message: 'The city must be less than 50 characters.' })
    city?: string;

    @IsString()
    @IsOptional()
    @MaxLength(50, { message: 'The state must be less than 50 characters.' })
    state?: string;

    @IsString()
    @IsOptional()
    @MaxLength(50, { message: 'The country must be less than 50 characters.' })
    country?: string;

    @IsString()
    @IsOptional()
    @MaxLength(255, { message: 'The website must be less than 255 characters.' })
    website?: string;

    @IsString()
    @IsOptional()
    @MaxLength(30, { message: 'The department must be less than 30 characters.' })
    department?: string;

    @IsString()
    @IsNotEmpty({ message: 'The designation field is required.' })
    @MaxLength(30, { message: 'The designation must be less than 30 characters.' })
    designation?: string;

    @IsString()
    @IsOptional()
    @IsIn(
        [
            'call-done',
            'follow-up',
            'in-progress',
            'invalid',
            'loss',
            'mail-done',
            'no-action',
            'on-hold',
            'price-awaited',
            'quotation-shared',
            'won',
            'open',
            'enquiry-received',
        ],
        { message: 'The status must be one of the following: Call Done, Follow Up, In Progress, Invalid, Loss, Mail Done, No Action, On Hold, Price Awaited, Quotation Shared, Open, or Won.' }
    )
    status?: string;

    @IsNumber()
    @IsExists(User, { message: 'The assigned user id is not valid.' })
    @IsOptional()
    assigned_to!: number;

    @IsNumber()
    @IsExists(User, { message: 'The assigned by id is not valid.' })
    @IsOptional()
    assigned_by!: number;

    @IsNumber()
    @IsExists(User, { message: 'The field visit assigned user id is not valid.' })
    @IsOptional()
    fv_assigned_to!: number;

    @IsNumber()
    @IsExists(User, { message: 'The field visit assigned by id is not valid.' })
    @IsOptional()
    fv_assigned_by!: number;

    @IsArray()
    @ArrayNotEmpty({ message: 'The products field is required.' })
    products!: [ number | string, number ][];

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    @MaxLength(255, { message: 'The reason must be less than 255 characters.' })
    reason?: string;

    @IsString()
    @IsOptional()
    @MaxLength(20, { message: 'The bom must be less than 20 characters.' })
    bom?: string;

    @IsNotEmpty({ message: 'The employee count field is required.' })
    @IsString()
    employee_count!: string;

    @IsOptional()
    @IsString()
    @Transform(({ value }) => value === '' ? undefined : value)
    @IsUrl()
    @MaxLength(255, { message: 'The linkedin URL must be less than 255 characters.' })
    linkedin_url!: string;
}