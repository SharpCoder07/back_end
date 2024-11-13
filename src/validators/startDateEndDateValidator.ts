// startDateEndDateValidator.ts

import { ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments } from "class-validator";

@ValidatorConstraint({ name: "startDateEndDateValidator", async: false })
export class StartDateEndDateValidator implements ValidatorConstraintInterface {
  validate(endDate: Date, args: ValidationArguments) {
    const startDate = (args.object as any).start_date;
    return endDate >= startDate;
  }

  defaultMessage(args: ValidationArguments) {
    return "The end date must be later than the start date.";
  }
}
