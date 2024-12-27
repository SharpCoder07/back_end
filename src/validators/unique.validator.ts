    // import { registerDecorator, ValidationArguments, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';
    // import { Op } from 'sequelize';
    // import { Model, ModelCtor } from 'sequelize-typescript';

    // @ValidatorConstraint({ async: true })
    // export class IsUniqueConstraint implements ValidatorConstraintInterface {

    //     async validate(value: any, args: ValidationArguments) {
    //         const [model, field, id] = args.constraints as [ModelCtor<Model<any, any>>, string, number | string ];
    //         const object = args.object as { [key: number | string]: any  };
    //         console.log("object", object)
    //         if (value == null) {
    //             return true;
    //         }
    //         const whereCondition: Record<string, any> = { [field]: value };

    //         if (object?.[id]) {
    //             whereCondition.id = { [Op.ne]: object[id] };
    //         }   

    //             console.log("whereCondition", { [Op.ne]: object[id] })

    //         const existingRecord = await model.findOne({
    //             where: whereCondition
    //         });

    //         return !existingRecord;
    //     }

    //     defaultMessage(args: ValidationArguments) {
    //         return `The ${args.property} has already been taken.`;
    //     }
    // }

    // export function IsUnique(model: ModelCtor<Model<any, any>>, field: string, id?: number | string, validationOptions?: ValidationOptions) {
    //     return function (object: Object, propertyName: string) {
    //         registerDecorator({
    //             target: object.constructor,
    //             propertyName: propertyName,
    //             options: validationOptions,
    //             constraints: [model, field, id],
    //             validator: IsUniqueConstraint,
    //         });
    //     };
    // }







import { registerDecorator, ValidationArguments, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';
import { Op } from 'sequelize';
import { Model, ModelCtor } from 'sequelize-typescript';

@ValidatorConstraint({ async: true })
export class IsUniqueConstraint implements ValidatorConstraintInterface {
    async validate(value: any, args: ValidationArguments) {
        const [model, field, id] = args.constraints as [ModelCtor<Model<any, any>>, string, number | string ];
        const object = args.object as { [key: number | string]: any };

        if (value == null) {
            return true;
        }

        const whereCondition: Record<string, any> = { [field]: value };

        if (object[id]) {
            whereCondition.id = { [Op.ne]: object[id] };
        }

        try {
            const existingRecord = await model.findOne({
                where: whereCondition
            });
            return !existingRecord;
        } catch (error) {
            console.error("Error querying the database:", error);
            return false;
        }
    }

    defaultMessage(args: ValidationArguments) {
        return `The ${args.property} has already been taken.`;
    }
}

export function IsUnique(model: ModelCtor<Model<any, any>>, field: string, id?: number | string, validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [model, field, id],
            validator: IsUniqueConstraint,
        });
    };
}
