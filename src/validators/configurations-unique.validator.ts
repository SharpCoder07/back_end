import { registerDecorator, ValidationArguments, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';
import { Configurations } from '../models/configurations';

@ValidatorConstraint({ async: true })
export class IsUniqueConstraint implements ValidatorConstraintInterface {
    async validate(value: string, args: ValidationArguments) {
        const [field] = args.constraints;
        const existingRecord = await Configurations.findOne({ where: { [field]: value } });
        return !existingRecord;
    }

    defaultMessage(args: ValidationArguments) {
        const [field] = args.constraints;
        return `${field} already exists.`;
    }
}

export function IsUnique(field: string, validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [field],
            validator: IsUniqueConstraint,
        });
    };
}
