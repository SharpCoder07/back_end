import { registerDecorator, ValidationArguments, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';
import { Configurations } from '../models/configurations';
import { Op } from 'sequelize';

@ValidatorConstraint({ async: true })
export class IsUniqueConstraint implements ValidatorConstraintInterface {

    async validate(value: any, args: ValidationArguments) {
        const field = args.constraints[0];
        const object = args.object as any;
        const id = object.id;

        if (!value) {
            return true;
        }

        let existingRecord;

        if (id) {
            existingRecord = await Configurations.findOne({
                where: {
                    [field]: value,
                    id: { [Op.ne]: id }
                }
            });
        } else {
            existingRecord = await Configurations.findOne({
                where: { [field]: value }
            });
        }
        if (existingRecord) {
            return false;
        }

        return true;
    }
    defaultMessage(args: ValidationArguments) {
        return `The ${args.property} already has been taken.`;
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
