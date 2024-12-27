import { ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments } from "class-validator";

@ValidatorConstraint({ name: "EnddateStartDate", async: false })
export class EnddateStartDate implements ValidatorConstraintInterface {
  validate(endDate: Date, args: ValidationArguments) {
    const startDate = (args.object as any).start_date;
    return endDate >= startDate;
  }

  defaultMessage(args: ValidationArguments) {
    return "The end date must be later than the start date.";
  }
}
