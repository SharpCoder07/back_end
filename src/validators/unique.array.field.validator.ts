import { registerDecorator, ValidationArguments, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";
import { Op, Sequelize } from 'sequelize';
import { Model, ModelCtor } from 'sequelize-typescript';

@ValidatorConstraint({async: true})
export class UniqueArrayElementConstraint implements ValidatorConstraintInterface{
    async validate(value: any, args?: ValidationArguments): Promise<boolean> {
        const [model, field, constField, id] = args?.constraints as [ModelCtor<Model<any, any>>, string, string | number, number | string ];
        const object = args?.object as { [key: number | string]: any };

        if (!value || !Array.isArray(value) || value.length === 0) {
            return true;
        }
        const jsonValue = JSON.stringify(value);
        const jsonCondition = Sequelize.literal(
            `JSON_CONTAINS(${field}, '${jsonValue}')`
        );
        const conditions: any = {
            [Op.and]: [jsonCondition],
        };
        if (object[id]) {
            conditions[Op.and].push({
                id: { [Op.ne]: Number(object[id]) },
            });
        }
        if (object[constField]) {
            conditions[Op.and].push({
                [constField]: object[constField],
            });
        }
        console.log("whereCondition", conditions);

        try {
            const existingRecord = await model.findAll({
                where: conditions
            });

            if (existingRecord.length > 0) {
                console.log("existingRecord", existingRecord);
                const conflictingValues = existingRecord.map((record) => record.get(field));
                console.error(
                    `Validation failed: Conflicting values for field "${field}": ${conflictingValues.join(", ")}`
                );
                return false;
            }
        } catch (error) {
            console.error("Error querying the database:", error);
            return false;
        }
        return true;

    }
    defaultMessage(args: ValidationArguments): string {
        return `Some values of "${args.value}" for field "${args.property}" already exist in the database.`;
    }
}

export function IsUniqueArrayElement(model: ModelCtor<Model<any, any>>, field: string, constField?: string | number, id?: number | string, validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [model, field, constField, id],
            validator: UniqueArrayElementConstraint,
        });
    };
}