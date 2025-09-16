import { Op } from "sequelize";
import { log } from "../config/logger.config";
import Company from "../models/company";
import User from "../models/user";
import { BaseRepository } from "./base.repository";
import Role from "../models/role";
import { UserModulePermission } from "../models/user.module.permission";
import Department from "../models/department";
import Designation from "../models/designation";
import { applyFilters } from "../utils/filters.helper";
import { UserAllowedFields } from "../utils/enum.data";
import { SORT_BY, SORT_ORDER, LIMIT, OFFSET } from "../utils/enum.data";
import Permission from "../models/permission";
import { Module } from "../models/module";
import { RoleModulePermission } from "../models/role.module.permission";
import Profile from "../models/profile";


export class UsersRepository extends BaseRepository<User> {
    public async get(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<User[] | any> {
        try {
            const whereClause: any = {};
            if (search) {
                whereClause[Op.or] = [
                    { name: { [Op.like]: `%${search}%` } },
                    { email: { [Op.like]: `%${search}%` } },
                    { phone: { [Op.like]: `%${search}%` } },
                    { status: { [Op.like]: `%${search}%` } },
                ];
            }
            if (filters) {
                applyFilters(filters, whereClause, UserAllowedFields);
            }
            const totalRecords = await User.count();
            const filteredRecords = await User.count({
                where: whereClause,
                include: [
                    { model: Company, as: 'company', attributes: ['id', 'name'] },
                ]
            });
            const totalPages = Math.ceil(filteredRecords / limit);
            const currentPage = offset / limit + 1;
            const users = await User.findAll({
                where: whereClause,
                attributes: ['id', 'name', 'email', 'phone', 'status', 'company_id', 'status', 'is_verified', 'country_code'],
                order: [[sortBy || SORT_BY, sortOrder || SORT_ORDER]],
                limit: limit || LIMIT,
                offset: offset || OFFSET,
                include: [
                    { model: Company, as: 'company', attributes: ['id', 'name'] },
                ]
            });
            return { users, meta: { totalRecords, filteredRecords, totalPages, currentPage } };

        } catch (error: any) {
            log.error("Error in fetching users", error);
            throw new Error(error);
        }
    }

    public async store(attributes: any): Promise<User | any> {
        try {
            return await User.create(
                { ...attributes }
            );
        } catch (error: any) {
            log.error("Error in store user", error);
            throw new Error(error);
        }
    }

    public async getById(id: number | string): Promise<User | any> {
        try {
            return await User.findOne({
                where: {
                    id: id,
                },
                attributes: ['id', 'name', 'email', 'phone', 'avatar', 'is_verified', 'status', 'is_super_admin', 'company_id', 'department_id', 'designation_id', 'country_code'],
                include: [
                    {
                        model: Profile,
                        as: 'profile',
                    },
                    {
                        model: Department,
                        attributes: ['id', 'name']
                    },
                    {
                        model: Designation,
                        attributes: ['id', 'name']
                    },
                    {
                        model: Company,
                        attributes: ['id', 'name', 'is_admin_company']
                    },
                    {
                        model: Role,
                        attributes: ['id', 'name', 'label',],
                        as: 'roles',
                        through: { attributes: [] },
                        include: [
                            {
                                model: RoleModulePermission,
                                as: 'roleModulePermissions',
                                attributes: ['role_id', 'module_id', 'permission_id'],
                                include: [
                                    {
                                        model: Module,
                                        attributes: ['id', 'name', 'parent_id']
                                    },
                                    {
                                        model: Permission,
                                        attributes: ['id', 'name', 'parent_id']
                                    }
                                ]
                            },
                        ]

                    },
                    {
                        model: Module,
                        attributes: ['id', 'name', 'parent_id'],
                        through: { attributes: [] },
                        include: [
                            { model: Module, as: 'parent', attributes: ['id', 'name', 'parent_id'] },
                            { model: Module, as: 'child', attributes: ['id', 'name', 'parent_id'] },
                            {
                                model: Permission,
                                as: "user_permissions",
                                attributes: ['id', 'name', 'parent_id'],
                                through: {
                                    attributes: []
                                },
                                include: [
                                    { model: Permission, as: 'parent', attributes: ['id', 'name', 'parent_id'] },
                                    { model: Permission, as: 'child', attributes: ['id', 'name', 'parent_id'] },
                                ]
                            }
                        ]
                    },
                ]
            })
        } catch (error: any) {
            log.error("Error in fetch user by id:", error);
            throw new Error(error);
        }
    }

    public async getByEmail(email: string): Promise<User | any> {
        try {
            return await User.findOne({
                where: { email: email, status: 'active' },
                include: [
                    {
                        model: Company,
                        attributes: ['id', 'name']
                    }
                ]
            });
        } catch (error: any) {
            log.error("Error in fetch user by email:", error);
            throw new Error(error);
        }
    }

    public async update(id: number | string, attributes: any): Promise<User | any> {
        try {
            return await User.update(
                {
                    ...attributes
                },
                {
                    where: { id }
                }
            );
        } catch (error: any) {
            log.error("Error in update user", error);
            throw new Error(error);
        }
    }

    public async fillUserRoleAndModulePermission(data: User, attributes: any): Promise<any> {
        try {
            if (attributes.roles && attributes.roles.length > 0) {
                await data.$set('roles', attributes.roles);
            }
            if (attributes.permissions && attributes.permissions.length > 0) {
                const newPermissions: { permission_id: number; module_id: number }[] = attributes.permissions.flatMap((permission: { permission_id: number[]; module_id: number }) =>
                    permission.permission_id.map((id: number) => ({
                        permission_id: id,
                        module_id: permission.module_id
                    }))
                );
                if (newPermissions.length > 0) {
                    const transaction = await data.sequelize?.transaction();
                    if (!transaction) {
                        throw new Error("Transaction could not be started");
                    }
                    try {
                        await UserModulePermission.destroy({ where: { user_id: data.id }, transaction });
                        for (const permission of newPermissions) {
                            await UserModulePermission.create({ user_id: data.id, module_id: permission.module_id, permission_id: permission.permission_id }, { transaction });
                        }
                        return await transaction.commit();
                    } catch (error: any) {
                        await transaction.rollback();
                        log.error("Error in update user role & module permission", error);
                        throw new Error(error);
                    }
                }
            } else {
                await UserModulePermission.destroy({ where: { user_id: data.id } });
            }
        } catch (error: any) {
            log.error("Error in update user and module permission", error);
            throw new Error(error);
        }
    }

    public async getByEmailOrPhoneNeId(id: number | string, email: string, phone: string | number): Promise<User | any> {
        return await User.findOne({
            where: {
                [Op.or]: [
                    { email: email, id: { [Op.ne]: id } },
                    { phone: phone, id: { [Op.ne]: id } },
                ],
            },
        });
    }
    public async destroy(id: number | string): Promise<number | any> {
        try {
            return await User.destroy({ where: { id } });
        } catch (error: any) {
            log.error('Error in delete user:', error);
            throw new Error(error.message);
        }
    }

    public list = async (data: any): Promise<User[] | any> => {
        try {
            return User.findAll({
                where: { status: 'active' },
                attributes: ['id', 'name', 'email'],
            });
        } catch (error: any) {
            log.error("Error in fetching users", error);
            throw new Error(error);
        }
    }
}