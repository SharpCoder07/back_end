import { IsNotEmpty, MaxLength, IsString, IsIn, IsOptional } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import CheckList from "../../models/checklist";
import Employee from "../../models/employee";
import Subscription from "../../models/subscription";

export class CreateSubscriptionTicketDto {

    @IsNotEmpty()
    @IsExists(CheckList, { message: 'The check list id is not valid.' })
    checklist_id!: number;

    @IsOptional()
    @IsExists(Employee, { message: 'The employee id is not valid.' })
    employee_id?: number;

    @IsNotEmpty()
    @IsString()
    @MaxLength(60, { message: 'The title must be at most 60 characters long' })
    title!: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(255, { message: 'The description must be at most 255 characters long' })
    description!: string;

    @IsOptional()
    @IsString()
    @MaxLength(255, { message: 'The document must be at most 255 characters long' })
    document?: string;

    @IsString()
    @IsOptional()
    @IsIn(['open', 'closed', 'disputed', 'reopened', 'observation', 'archive', 'in-progress', 'escalated-to-oem'], { message: 'The status must be correct one.' })
    status!: string;

    @IsNotEmpty()
    @IsString()
    @IsIn(['high', 'medium', 'low', 'urgent'], { message: 'The priority must be high, medium, low or urgent.' })
    priority!: string;

    @IsOptional()
    // @IsExists(Employee, { message: 'The assigned to id is not valid.' })
    assigned_to!: number;

    // @IsExists(Employee, { message: 'The assigned by id is not valid.' })
    @IsOptional()
    assigned_by!: number;

    @IsOptional()
    // @IsExists(Employee, { message: 'The created by id is not valid.' })
    created_by!: number;

    @IsOptional()
    creator!: string;

    @IsNotEmpty()
    @IsExists(Subscription, { message: 'The subscription id is not valid.' })
    subscription_id!: number;

}