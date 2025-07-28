import { plainToInstance } from "class-transformer";
import { CreateUserDto } from "../dto/users/create.user.dto";
import User from "../models/user";
import { UsersRepository } from "../repositories/users.repository";
import { NotFoundException } from "../exceptions/errors/not.found.exception";
import { UpdateUserDto } from "../dto/users/update.user.dto";
import { BadRequestException } from "../exceptions/errors/bad.request.exception";
import bcrypt from "bcrypt";
import config from "../config/config";
import { UserDto } from "../dto/users/user.dto";
import { ACTION } from "../utils/enum.data";
import { SystemLogsService } from "./system.logs.services";
import { log } from "../config/logger.config";
import Permission from "../models/permission";
import { ProfileService } from "./profile.service";

export class UsersService {
    private module = 'user';
    private readonly usersRepository: UsersRepository;
    protected logService: SystemLogsService;
    private profileService: ProfileService;

    constructor() {
        this.usersRepository = new UsersRepository();
        this.logService = new SystemLogsService();
        this.profileService = new ProfileService();
    }

    public async getAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<User[] | any> {
        try {
            const response = await this.usersRepository.get(search, limit, offset, sortBy, sortOrder, filters);

            return response;
        } catch (error: any) {
            log.error("Error in get all users", error);
            throw new Error(error);
        }
    }

    public async store(attributes: CreateUserDto): Promise<User | any> {
        try {
            const { profile, user, ipAddress, userAgent } = attributes;
            const existingUser = await this.getByEmail(attributes.email);
            if (existingUser) {
                throw new BadRequestException("Email already registered.")
            }
            attributes.password = await bcrypt.hash(attributes.password, config.SALT_ROUND!);
            const createdUser = await this.usersRepository.store(attributes);
            if (attributes.roles) {
                await createdUser.$set('roles', attributes.roles)
            }
            if (attributes.permissions && attributes.permissions.length > 0) {
                await this.usersRepository.fillUserRoleAndModulePermission(createdUser, attributes);
            }
            if (profile && createdUser) {
                const userProfile = {
                    ...profile,
                    user_id: createdUser.id,
                    user: {
                        id: attributes.user?.id,
                    },
                    ipAddress: ipAddress,
                    userAgent: userAgent
                };
                await this.profileService.create(userProfile);
            }
            if (createdUser) {
                const logData = {
                    actioned_by: attributes.user?.id || '',
                    type: this.module,
                    type_id: createdUser.id || null,
                    action: ACTION.CREATE,
                    data: attributes || {},
                    ip_address: ipAddress,
                    user_agent: userAgent,
                    message: 'User created successfully'
                };
                await this.logService.create(logData);

                return plainToInstance(UserDto, user, { excludeExtraneousValues: true });
            } else {
                log.error("Error in store user due to some error occured");
                throw new NotFoundException("Some error occured");
            }
        } catch (error: any) {
            log.error("Error in store user", error);
            throw new Error(error);
        }
    }

    public async getById(id: number | string): Promise<User | any> {
        try {
            return await this.usersRepository.getById(id);
        } catch (error: any) {
            log.error("Error in get user by id", error);
            throw new Error(error);
        }
    }

    public async getByEmail(email: string): Promise<User | any> {
        try {
            return await this.usersRepository.getByEmail(email);
        } catch (error: any) {
            log.error("Error in get user by email", error);
            throw new Error(error);
        }
    }

    public async update(id: number | string, attributes: UpdateUserDto): Promise<User | any> {
        try {
            const { ipAddress, userAgent, profile } = attributes;
            const existingUser = attributes.email && attributes.phone ? await this.usersRepository.getByEmailOrPhoneNeId(id, attributes.email, attributes.phone) : '';
            if (existingUser) {
                log.error("Error in update user", existingUser);
                throw new Error("An unknown error due to email or phone is already in use!");
            }

            const [affectedRowsCount] = await this.usersRepository.update(id, attributes);
            if (affectedRowsCount > 0) {
                const user = await this.getById(id);
                if (!user) {
                    console.error(`CRITICAL ERROR: User with ID ${id} DOES NOT EXIST in the database!`);
                    throw new Error(`User with ID ${id} not found in the database.`);
                }
                if (attributes.roles) {
                    await user.$set('roles', attributes.roles)
                }
                if (attributes.permissions) {
                    await this.usersRepository.fillUserRoleAndModulePermission(user, attributes);
                }
                if (profile && affectedRowsCount > 0) {
                    const userProfile = {
                        ...profile,
                        user_id: user.id,
                        user: {
                            id: attributes.user?.id,
                        },
                        ipAddress: ipAddress,
                        userAgent: userAgent
                    };
                    await this.profileService.updateUserProfile(user.id, userProfile);
                    console.log("User profile updated successfully:", userProfile);
                }
                const logData = {
                    actioned_by: attributes?.user?.id || user?.id || '',
                    type: this.module,
                    type_id: user.id,
                    action: ACTION.UPDATE,
                    data: attributes || {},
                    ip_address: ipAddress,
                    user_agent: userAgent,
                    message: 'User updated successfully'
                };
                await this.logService.create(logData);
                return await this.getById(id);
            } else {
                log.error("Error in update user due to some issue!");
                throw new Error("Error in update user due to some issue!")
            }
        } catch (error: any) {
            log.error("Error in update user", error);
            throw new Error(error);
        }
    }

    public list = async (data: any): Promise<User[] | any> => {
        try {
            return await this.usersRepository.list(data);
        } catch (error: any) {
            log.error("Error in list user", error);
            throw new Error(error);
        }
    }

    public async changePassword(user_id: number | string, attributes: any): Promise<any> {
        try {
            const user = await this.getById(attributes.userId || user_id);
            if (!user) {
                log.error("Error in change password due to user not found");
                throw new NotFoundException("User not found");
            }
            // const passwordMatch = await this.isPasswordMatch(attributes.old_password, user.password);
            // if (!passwordMatch) {
            //     log.error("Error in change password due to invalid credentials");
            //     throw new BadRequestException("Invalid credentials")
            // }
            attributes.password = await bcrypt.hash(attributes.password, config.SALT_ROUND!);
            const updatedUser = await this.update(user.id, attributes);
            if (updatedUser) {
                const logData = {
                    actioned_by: user_id,
                    type: 'auth',
                    action: 'change_password',
                    data: user || {},
                    ip_address: attributes.ipAddress,
                    user_agent: attributes.userAgent,
                    message: 'User changed password successfully.'
                };
                await this.logService.create(logData);
                return updatedUser;
            } else {
                log.error("Error in change password due to user not found");
                throw new NotFoundException("User not found");
            }
        } catch (error: any) {
            log.error("Error in change password", error);
            if (error.name == 'BadRequestException') {
                throw new BadRequestException(error.message);
            }
            if (error.name == 'NotFoundException') {
                throw new NotFoundException(error.message);
            }
            else {
                throw new Error(error.message);
            }
        }
    }
}