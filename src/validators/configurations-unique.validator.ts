import { registerDecorator, ValidationArguments, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';
import { Configurations } from '../models/configurations';
import { Op } from 'sequelize';

@ValidatorConstraint({ async: true })
export class IsUniqueConstraint implements ValidatorConstraintInterface {

    async validate(value: any, args: ValidationArguments) {
        const field = args.constraints[0];  // e.g., 'name' or 'type'
        const object = args.object as any;  // The DTO object (contains id if updating)
        const id = object.id;  // Check if the id is present (indicates update operation)

        // Skip validation if the value is undefined or null
        if (!value) {
            return true; // Allow other validators to handle required validation
        }

        // Query for existing records that have the same 'name' or 'type'
        let existingRecord;

        if (id) {
            // Update case: Find records with the same name/type but exclude the current record by id
            existingRecord = await Configurations.findOne({
                where: {
                    [field]: value,
                    id: { [Op.ne]: id }  // Exclude the current record's id
                }
            });
        } else {
            // Create case: Check if a record exists with the same name/type
            existingRecord = await Configurations.findOne({
                where: { [field]: value }
            });
        }

        // If a record exists, it means the name/type is not unique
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
