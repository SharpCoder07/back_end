import { plainToClass } from "class-transformer";
import { VendorService } from "../../services/vendor.service";
import { CreateVendorDto } from "../../dto/vendor/create.vendor.dto";
import { validate } from "class-validator";
import { GraphQLError } from "graphql";

const vendorService = new VendorService();

export const vendorResolvers = {
    Query: {
        vendors: async(_: any, args: {limit?: number, offset?: number, search?: string, filter?: any, orderBy?: string, sortOrder?: 'ASC' | 'DESC'}) => {
            const result = await vendorService.getAll(args)
            console.log("Vendors fetched:", result);
            return result ?? []
        },
        vendor: async(_: any, { id }: { id: string }) => await vendorService.getById(id), 
    },
    Mutation: {
        create: async(_: any, args: {data: any}, context: any) => {
            const dto = plainToClass(CreateVendorDto, args.data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                const formattedErrors: Record<string, string> = {};
                 errors.map(err => {
                    if (err.constraints) {
                        formattedErrors[err.property] = Object.values(err.constraints).join(', ');
                    }
                });
                console.error("Validation errors:", formattedErrors);
                throw new GraphQLError('Validation failed', {
                    extensions: { code: 'BAD_USER_INPUT', errors: formattedErrors },
                });
            }
            try{
                return await vendorService.create(dto, context);
            }catch (error: Error | any) {
                console.error("Error in creating vendor:", error);
                throw new GraphQLError("Error in creating vendor", {
                    extensions: {
                        code: "INTERNAL_SERVER_ERROR",
                        originalError: error.message,
                    },
                });
            }
        },
        update: async(_: any, args: { id: number | string, data: any }, context: any) => {
            const { id, data } = args;
            return await vendorService.update(id, data, context);
        },
        changeStatus: async(_: any, args: { id: number | string, data: {status: string} }, context: any) => {
            return await vendorService.changeStatus(args.id, args.data, context);
        },
        delete: async(_: any, args: { id: number | string }, context: any) => {
            return await vendorService.delete(args.id, context);
        }
    }
}