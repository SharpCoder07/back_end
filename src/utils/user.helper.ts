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