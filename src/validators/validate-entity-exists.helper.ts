import { registerDecorator, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';
import { Model, FindOptions } from 'sequelize';

@ValidatorConstraint({ async: true })
export class IsEntityExistsConstraint implements ValidatorConstraintInterface {
    async validate(id: number, args: any) {
        const [model] = args.constraints;
        const entity = await model.findByPk(id);
        return !!entity;
    }

    defaultMessage(args: any) {
        return `Entity with ID ${args.value} does not exist.`;
    }
}

export function IsEntityExists<T extends Model>(model: { new (): T }, validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [model],
            validator: IsEntityExistsConstraint,
        });
    };
}
