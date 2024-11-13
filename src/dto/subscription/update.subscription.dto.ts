import { IsNotEmpty, IsNumber, IsDate, Validate } from "class-validator";
import { StartDateEndDateValidator } from "../../validators/startDateEndDateValidator";
import { IsEntityExists } from "../../validators/validate-entity-exists.helper";
import Plan from "../../models/plan";
import Company from "../../models/company";
import Subscription from "../../models/subscription";
import { Type } from 'class-transformer';

export class UpdateSubscriptionDto {
    @IsNotEmpty({ message: 'The id field is required.' })
    @IsNumber()
    @IsEntityExists(Subscription, { message: 'The id is not valid.' })
    id!: number;

    @IsNotEmpty({ message: 'The plan id field is required.' })
    @IsNumber({}, { message: 'The plan id must be a number.' })
    @IsEntityExists(Plan, { message: 'The plan id is not valid.' })
    plan_id!: number;

    @IsNotEmpty({ message: 'The company id field is required.' })
    @IsNumber({}, { message: 'The company id must be a number.' })
    @IsEntityExists(Company, { message: 'The company id is not valid.' })
    company_id!: number;

    @IsNotEmpty({ message: 'The start date field is required.' })
    @IsDate({ message: 'The start date must be a valid date.' })
    @Type(() => Date)
    start_date!: Date;

    @IsNotEmpty({ message: 'The end date field is required.' })
    @IsDate({ message: 'The end date must be a valid date.' })
    @Type(() => Date)
    @Validate(StartDateEndDateValidator, { message: 'The end date must be after the start date.' })
    end_date!: Date;
}
