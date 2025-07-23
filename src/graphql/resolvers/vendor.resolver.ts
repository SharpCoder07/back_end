import { plainToClass } from "class-transformer";
import { VendorService } from "../../services/vendor.service";
import { CreateVendorDto } from "../../dto/vendor/create.vendor.dto";
import { validate } from "class-validator";
const vendorService = new VendorService();

export const vendorResolvers = {
    Query: {
        vendors: async(_: any, args: {limit?: number, offset?: number}) => await vendorService.getAll(),
        vendor: async(_: any, { id }: { id: string }) => await vendorService.getById(id), 
    },
    Mutation: {
        create: async(_: any, args: {input: any}, context: any) => {
            try{
                const dto = plainToClass(CreateVendorDto, args.input);
                const errors = await validate(dto);
                if (errors.length > 0) {
                    throw new Error(`Validation failed: ${errors.map(e => e.constraints).join(', ')}`);
                }
                return await vendorService.create(dto, context);
            }catch (error: Error | any) {
                throw new Error(`Error creating vendor: ${error.message}`);
            }
        },
        update: async(_: any, args: { id: number | string, input: any }, context: any) => {
            const { id, input } = args;
            return await vendorService.update(id, input, context);
        },
        changeStatus: async(_: any, args: { id: number | string, status: string }, context: any) => {
            return await vendorService.changeStatus(args.id, args.status, context);
        },
        delete: async(_: any, args: { id: number | string }, context: any) => {
            return await vendorService.delete(args.id, context);
        }
    }
}