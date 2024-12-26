import { registerDecorator, ValidationArguments, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';
import { Model, ModelCtor, Op } from 'sequelize';

@ValidatorConstraint({ async: true })
export class IsUniqueConstraint implements ValidatorConstraintInterface {

    async validate(value: any, args: ValidationArguments) {
        const [model, field] = args.constraints as [ModelCtor<Model>, string];  // Use ModelCtor for compatibility
        const object = args.object as any;
        const id = object.id;

        if (!value) {
            return true;
        }

        let existingRecord;

        if (id) {
            existingRecord = await model.findOne({
                where: {
                    [field]: value,
                    id: { [Op.ne]: id }
                }
            });
        } else {
            existingRecord = await model.findOne({
                where: { [field]: value }
            });
        }

        return !existingRecord;
    }

    defaultMessage(args: ValidationArguments) {
        return `The ${args.property} has already been taken.`;
    }
}

export function IsUnique(model: ModelCtor<Model>, field: string, validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [model, field],
            validator: IsUniqueConstraint,
        });
    };
}
