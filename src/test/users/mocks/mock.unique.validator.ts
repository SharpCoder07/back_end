import { registerDecorator, ValidationArguments, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';
@ValidatorConstraint({ async: true }) 
export class IsUniqueConstraintMock implements ValidatorConstraintInterface { 
    async validate(value: any, args: ValidationArguments) { 
        return true; // Simulate always unique for tests 
    } 
} 

export function IsUniqueMock(validationOptions?: ValidationOptions) { 
    return function (object: Object, propertyName: string) { 
        registerDecorator({ 
            target: object.constructor, 
            propertyName: propertyName, 
            options: validationOptions, 
            constraints: [], 
            validator: IsUniqueConstraintMock, 
        });
    }; 
}