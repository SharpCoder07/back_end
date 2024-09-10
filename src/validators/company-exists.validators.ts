import { registerDecorator, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';
import Company from '../models/company';

@ValidatorConstraint({ async: true })
export class IsCompanyExistsConstraint implements ValidatorConstraintInterface {
    async validate(companyId: number) {
        const company = await Company.findByPk(companyId);
        return !!company;
    }

    defaultMessage() {
        return 'Company with ID ($value) does not exist';
    }
}

export function IsCompanyExists(validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [],
            validator: IsCompanyExistsConstraint,
        });
    };
}
