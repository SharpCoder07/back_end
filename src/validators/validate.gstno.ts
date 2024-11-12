import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';

function isValidGST(gstin: string) {
    const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    return gstinRegex.test(gstin);
}

export function IsValidGST(validationOptions?: ValidationOptions) {
    return (object: Object, propertyName: string) => {
        registerDecorator({
            name: 'isValidGST',
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            validator: {
                validate(value: any, args: ValidationArguments) {
                    if (!value) {
                        return true;
                    }
                    return typeof value === 'string' && isValidGST(value);
                },
                defaultMessage(args: ValidationArguments) {
                    return 'Invalid GST number format.';
                }
            }
        });
    };
}
