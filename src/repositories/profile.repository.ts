import Profile from "../models/profile";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";
import User from "../models/user";

export class ProfileRepository extends BaseRepository<Profile> {
    constructor() {
        super();
    }
    public async getAll(attributes?: any[]): Promise<Profile[]> {
        try {
            return await Profile.findAll({ attributes });
        } catch (error: any) {
            log.error("Error fetching profiles:", error);
            throw new Error(error);
        }
    }
    public async show(id: string): Promise<Profile | null> {
        try {
            return await Profile.findByPk(id);
        } catch (error: any) {
            log.error(`Error fetching profile with id ${id}:`, error);
            throw new Error(error);
        }
    }
    public async getByUserId(userId: string | number): Promise<Profile | null> {
        try {
            return await Profile.findOne({
                where: { user_id: userId },
                include: [
                    {
                        model: User,
                        as: "user",
                        attributes: ['id', 'name', 'email', 'phone'],
                    }
                ]
            });
        } catch (error: any) {
            log.error(`Error fetching profile for user with id ${userId}:`, error);
            throw new Error(error);
        }
    }
    public async create(data: any, transaction?: any): Promise<Profile> {
        try {
            return await Profile.create(data, { transaction });
        } catch (error: any) {
            log.error("Error creating profile:", error);
            throw new Error(error);
        }
    }
    public async update(id: string, data: any): Promise<Profile | any> {
        try {
            const profile = await Profile.findByPk(id);
            if (!profile) {
                return false;
            }
            await profile.update(data);
            return this.show(id);
        } catch (error: any) {
            log.error(`Error updating profile with id ${id}:`, error);
            throw new Error(error);
        }
    }
    public async delete(id: string): Promise<Profile | any> {
        try {
            const profile = await Profile.findByPk(id);
            if (profile) {
                await profile.destroy();
                return profile;
            }
            return false;
        } catch (error: any) {
            log.error(`Error deleting profile with id ${id}:`, error);
            throw new Error(error);
        }
    }

    public async updateUserProfile(userId: string, data: any): Promise<Profile | any> {
        try {
            console.log("User Data", data)
            const profile = await Profile.findOne({
                where: {
                    user_id: userId
                }
            });
            if (!profile) {
                return await Profile.create({ user_id: userId, ...data });
            }
            await profile.update({ ...data });
            return profile;
        } catch (error: any) {
            log.error(`Error updating user profile with userId ${userId}:`, error);
            throw new Error(error);
        }
    }
}