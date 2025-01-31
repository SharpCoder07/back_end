

import { ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments } from 'class-validator';

@ValidatorConstraint({ async: false })
export class IsArrayOrObjectValidator implements ValidatorConstraintInterface {
    validate(value: any, args: ValidationArguments) {
        if (value === null || value === undefined) return false;
        if (Array.isArray(value) || typeof value === 'object') {
            // If it's an object or an array, ensure it's not empty
            if (Array.isArray(value)) return value.length > 0;
            if (typeof value === 'object') return Object.keys(value).length > 0;
        }
        return false;    
    }

    defaultMessage(args: ValidationArguments) {
        return 'Data must be an array or an object';
    }
}