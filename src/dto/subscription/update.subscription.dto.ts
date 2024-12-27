import { IsNotEmpty, IsNumber, IsDate, Validate } from "class-validator";
import { EnddateStartDate } from "../../validators/enddatestartdate.validator";
import { IsExists } from "../../validators/exists.validator";
import Plan from "../../models/plan";
import Subscription from "../../models/subscription";
import { Type } from 'class-transformer';
import Customer from "../../models/customer";

export class UpdateSubscriptionDto {
    @IsNotEmpty({ message: 'The id field is required.' })
    @IsNumber()
    @IsExists(Subscription, { message: 'The id is not valid.' })
    id!: number;

    @IsNotEmpty({ message: 'The plan id field is required.' })
    @IsNumber({}, { message: 'The plan id must be a number.' })
    @IsExists(Plan, { message: 'The plan id is not valid.' })
    plan_id!: number;

    @IsNotEmpty({ message: 'The customer id field is required.' })
    @IsNumber({}, { message: 'The customer id must be a number.' })
    @IsExists(Customer, { message: 'The customer id is not valid.' })
    customer_id!: number;

    @IsNotEmpty({ message: 'The start date field is required.' })
    @IsDate({ message: 'The start date must be a valid date.' })
    @Type(() => Date)
    start_date!: Date;

    @IsNotEmpty({ message: 'The end date field is required.' })
    @IsDate({ message: 'The end date must be a valid date.' })
    @Type(() => Date)
    @Validate(EnddateStartDate, { message: 'The end date must be after the start date.' })
    end_date!: Date;
}
