import { IsIn, IsNotEmpty } from "class-validator";
import { PERMISSIONS } from "../../utils/enum.data";
import { BaseDto } from "../base.dto";
import Permission from "../../models/permission";

import { Op } from "sequelize";

export class CreatePermissionDto extends BaseDto{
    @IsNotEmpty({ message: 'Please select the name' })
    @IsIn(Object.values(PERMISSIONS), {
        message: `Permission must be one of: ${Object.values(PERMISSIONS).join(', ')}`,
    })
    name!: string;

    @IsNotEmpty({ message: 'Please select the module' })
    module!: string;

    static async validatePermissionName(moduleName: string, permissionName: string, excludeId?: number | string): Promise<any> {
        const query: any = {
            where: {
                module: moduleName,
                name: permissionName,
            },
        };        
        
        if (excludeId) {
            query.where.id = { [Op.ne]: excludeId };
        }
        const existingPermission = await Permission.findOne(query)

        if (existingPermission) {
            return {
                property: 'name',
                constraints: `Permission name "${permissionName}" already exists for module "${moduleName}"`,
            };
        }
        return null;
    }

}