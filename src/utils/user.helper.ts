import Models from "../models";
import User from "../models/user";


/**
 * Description placeholder
 *
 * @export
 * @async
 * @param {(number | string)} user_id 
 * @returns {Promise<User | any>} 
 */
export async function getUserDetails(user_id: number | string): Promise<User | any>{
    return await Models.User.findOne({ 
        where: {
            id: user_id,
            status: 'active', 
        }, 
        include: [
            {
                model: Models.Company,
                attributes: ['id', 'name', 'is_admin_company']
            },
            {
                model: Models.Role,
                attributes: ['id', 'name'],
                as: 'roles',
                through: {attributes: []},
                include: [
                    {
                        model: Models.RoleModulePermission,
                        as: 'roleModulePermissions',
                        attributes: ['role_id', 'module_id', 'permission_id'],
                        include: [
                            {
                                model: Models.Module,
                                attributes: ['id', 'name', 'parent_id']
                            },
                            {
                                model: Models.Permission,
                                attributes: ['id', 'name', 'parent_id']
                            }
                        ]
                    },
                ]

            },
            {
                model: Models.Module,
                attributes: ['id', 'name', 'parent_id'],
                through:{ attributes: [] },
                include: [
                    { model: Models.Module, as: 'parent', attributes: ['id', 'name', 'parent_id'] },
                    { model: Models.Module, as: 'child', attributes: ['id', 'name', 'parent_id']},
                    {
                        model: Models.Permission,
                        as:"user_permissions",
                        attributes: ['id', 'name', 'parent_id'],
                        through: {
                            attributes: []
                        },                                        
                        include: [
                            { model: Models.Permission, as: 'parent', attributes: ['id', 'name', 'parent_id'] },
                            { model: Models.Permission, as: 'child', attributes: ['id', 'name', 'parent_id']},
                        ]
                    }
                ]
            },                
        ] 
    }) 
}


/**
 * Description placeholder
 *
 * @export
 * @param {(object[] | any[])} modules 
 * @param {string} moduleName 
 * @param {string} permissionName 
 * @returns {boolean} 
 */
export function hasPermission(modules: object[] | any[], moduleName: string, permissionName: string): boolean{
    if(modules?.length > 0){
        return modules.some(module => 
            module.name === moduleName &&
            (module.user_permissions?.some((permission: any) => permission.name === permissionName) ||
            module.permissions?.some((permission: any) => permission.name === permissionName))
        );
    }else{
        return false;
    }
}


/**
 * Description placeholder
 *
 * @export
 * @param {(object[] | any[])} roles 
 * @param {string} moduleName 
 * @param {string} permissionName 
 * @returns {boolean} 
 */
export function hasRolePermission(roles: object[] | any[], moduleName: string, permissionName: string): boolean{
    if(roles?.length > 0){
        return roles.some(role => 
            role.roleModulePermissions?.some((data: any) => 
                (data.module?.name === moduleName && data.permission?.name === permissionName)
            )
        );
    }else{
        return false;
    }
}