import Profile from "../models/profile";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";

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
    public async getByUserId(userId: string): Promise<Profile | null> {
        try {
            return await Profile.findOne({
                where: { user_id: userId },
            });
        } catch (error: any) {
            log.error(`Error fetching profile for user with id ${userId}:`, error);
            throw new Error(error);
        }
    }
    public async create(data: any): Promise<Profile> {
        try {
            data.user_id = data?.user?.id; // Ensure user_id is set from the request
            return await Profile.create(data);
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
}