
import { log } from "../config/logger.config";
import Role from "../models/role";
import { BaseRepository } from "./base.repository";
import Permission from "../models/permission";
import { Module } from "../models/module";
import { RoleModulePermission } from "../models/role.module.permission";
import { QueryTypes } from "sequelize";
import database from "../config/database";
import { RoleAllowedFields } from "../utils/enum.data";
import { applyFilters } from "../utils/filters.helper";
import { Op } from "sequelize";

export class RolesRepository extends BaseRepository<Role>{
    public async findAllWithFilters(search:string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<Role[] | any>{
        try{
            const qry = `
            SELECT 
                r.id,
                r.name,
                r.label,
                r.parent_id,
                CAST(
                    COALESCE(
                        (
                            SELECT 
                                JSON_ARRAYAGG(
                                    JSON_OBJECT(
                                        'id', m.id,
                                        'name', m.name,
                                        'parent_id', m.parent_id,
                                        'permissions', (
                                            SELECT 
                                                JSON_ARRAYAGG(
                                                    JSON_OBJECT(
                                                        'id', p.id,
                                                        'name', p.name,
                                                        'parent_id', p.parent_id
                                                    )
                                                )
                                            FROM role_module_permission rmp2
                                            JOIN permissions p ON rmp2.permission_id = p.id
                                            WHERE rmp2.module_id = m.id
                                            AND rmp2.role_id = r.id
                                        )
                                    )
                                )
                            FROM (
                                SELECT DISTINCT m.id, m.name, m.parent_id
                                FROM modules m
                                JOIN role_module_permission rmp ON m.id = rmp.module_id
                                WHERE rmp.role_id = r.id
                            ) AS m
                        ),
                        '[]'
                        ) AS JSON
                ) AS modules
            FROM roles r
            GROUP BY r.id, r.name, r.label, r.parent_id;
            `;
            const roles = await database.query(qry, { type: QueryTypes.SELECT });
            console.log(JSON.stringify(roles, null, 2)); // This will pretty-print the entire object        
            return  roles;
        }catch(error: any){
            log.error("Error in fetching roles", error);
            throw new Error(error.message); 
        }
    }

    public getAll = async (search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<Role[] | any> => {
        try {
            const whereClause: any = {};
            if (search) {
                whereClause[Op.or] = [
                    { name: { [Op.like]: `%${search}%` } },
                    { label: { [Op.like]: `%${search}%` } },
                ];
            }
            if (filters) {
                applyFilters(filters, whereClause, RoleAllowedFields);
            }
            const totalRecords = await Role.count();
            const filteredRecords = await Role.count({
                where: whereClause,
                include: [
                    {
                        model: Module,
                        as: 'modules',
                        through: { attributes: [] },
                        attributes: ['id', 'name', 'parent_id'],
                        include: [
                            {
                                model: Permission,
                                as: 'permissions',
                                attributes: ['id', 'name', 'parent_id'],
                                through: { attributes: [] }
                            }
                        ]
                    }
                ]
            });
            const totalPages = Math.ceil(filteredRecords / limit);
            const currentPage = offset / limit + 1;
            const roles = await Role.findAll({
                where: whereClause,
                attributes: ['id', 'name', 'label', 'parent_id'],
                include: [
                    {
                        model: Module,
                        as: 'modules',
                        through: { attributes: [] },
                        attributes: ['id', 'name', 'parent_id'],
                        include: [
                            {
                                model: Permission,
                                as: 'permissions',
                                attributes: ['id', 'name', 'parent_id'],
                                through: { attributes: [] }
                            }
                        ]
                    }
                ],
                order: [[sortBy, sortOrder]],
                limit: limit || 10,
                offset: offset || 0,
            });
            return {
                data: roles,
                meta: {
                    totalRecords,
                    filteredRecords,
                    totalPages,
                    currentPage,
                    perPage: limit || 10,
                    hasNextPage: currentPage < totalPages,
                    hasPrevPage: currentPage > 1,
                }
            };
        } catch (error: any) {
            throw new Error(error);
        }
    }

    public async create(attributes: any): Promise<Role | any>{
        try{
            const role: Role = await Role.create(
                {... attributes}
            );
            if(!role){
                log.error("Unable to store role");
                throw new Error("Unable to store role");
            }

            return role;
        }catch(error: any){
            log.error("Error in store role", error);
            throw new Error(error); 
        }
    }

    public async findById(id: number | string): Promise<Role | any>{
        try{
            const role: Role | any =  await Role.findByPk(id, {
                include: [
                    {
                        model: Module, 
                        as: 'modules',
                        through: { attributes: [] }, 
                        attributes: ['id', 'name', 'parent_id'],
                        include: [
                            {
                                model: Permission, 
                                as: 'permissions',
                                attributes: ['id', 'name', 'parent_id'],
                                through: { attributes: [] }
                            }
                        ]
                    }
                ]
            });
            if(!role){
                log.error("Unable to fetch role by id");
                throw new Error("Unable to fetch role by id");
            }
            return role;
        }catch(error: any){
            log.error("Error in fetch role by id:", error);
            throw new Error(error); 
        }
    }

    public async findByName(name: string): Promise<Role | any>{
        try{
            return await Role.findOne({where: { name: name}, 
                include: [
                    {
                        model: Module, 
                        as: 'modules',
                        through: { attributes: [] }, 
                        attributes: ['id', 'name', 'parent_id'],
                        include: [
                            {
                                model: Permission, 
                                as: 'permissions',
                                attributes: ['id', 'name', 'parent_id'],
                                through: { attributes: [] }
                            }
                        ]
                    }
                ]
            });
        }catch(error: any){
            log.error("Error in fetch role by name:", error);
            throw new Error(error); 
        }
    }

    public async update(id: number | string, attributes: any): Promise<Role | any>{
        try{
            const role = await this.findById(id);
            if(!role){
                throw new Error('Role not found');
            }
            return await Role.update(
                {... attributes}, 
                {
                    where: {id}
                }
            );
        }catch(error: any){
            log.error("Error in update role", error);
            throw new Error(error); 
        }
    }
    
    public async filleUserRoleAndModulePermission(data: Role, attributes: any): Promise<any>{
        try{
            if(attributes.permissions && attributes.permissions.length > 0){
                    const newPermissions: { permission_id: number; module_id: number }[] = attributes.permissions.flatMap((permission: { permission_id: number[]; module_id: number }) => 
                    permission.permission_id?.map((id: number) => ({
                        permission_id: id,
                        module_id: permission.module_id
                    }))
                );
                if(newPermissions.length > 0){
                    const transaction = await data.sequelize?.transaction();
                    if (!transaction) {
                        throw new Error("Transaction could not be started");
                    }
                    try{
                        await RoleModulePermission.destroy({ where: { role_id: data.id }, transaction });
                        for (const permission of newPermissions) {
                            await RoleModulePermission.create({ role_id: data.id, module_id: permission.module_id, permission_id: permission.permission_id }, {transaction});                      
                        }
                        return await transaction.commit();
                    }catch(error: any){
                        await transaction.rollback();
                        log.error("Error in update role permission", error);
                        throw new Error(error);
                    }
                }
            }else{
                await RoleModulePermission.destroy({ where: { role_id: data.id } });
            }
        }catch(error: any){ 
            log.error("Error in update role permission", error);
            throw new Error(error);
        }
    }
    
    public async delete(id: number | string): Promise<any>{
        try{
            const result = await Role.destroy(
                {
                    where: {id}
                }
            );
            if(result){
                return true
            }else{
                log.error(`Error in delete role. role id ${id} not found`);
                throw new Error('Error in delete role. role id ${id} not found');
            }
        }catch(error: any){
            log.error("Error in update role", error);
            throw new Error(error); 
        }
    }
    public async list (): Promise<any> {
        try {
            return await Role.findAll({
                attributes: ['id', 'name', 'label'],
            });
        } catch (error: any) {
            throw new Error(error);
        }
    }
}