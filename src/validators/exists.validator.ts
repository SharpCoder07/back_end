import { registerDecorator, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';
import { Model } from 'sequelize';

@ValidatorConstraint({ async: true })
export class IsExistsConstraint implements ValidatorConstraintInterface {
    async validate(value: number | number[], args: any) {
        const [model] = args.constraints;
        if (value === null || value === undefined) {
            return true; // ✅ Skip validation when value is null or undefined
        }
        if (Array.isArray(value)) {
            const entities = await model.findAll({ where: { id: value } });
            return entities.length === value.length;
        }
        const entity = await model.findByPk(value);
        return !!entity;
    }

    defaultMessage(args: any) {
        return `Entity with ID ${args.value} does not exist.`;
    }
}

export function IsExists<T extends Model>(model: { new (): T }, validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [model],
            validator: IsExistsConstraint,
        });
    };
}
