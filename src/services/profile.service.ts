import { log } from "../config/logger.config";
import { ACTION } from "../utils/enum.data";
import { ProfileRepository } from "../repositories/profile.repository";
import { SystemLogsService } from "./system.logs.services";
export class ProfileService {
    private profileRepository: ProfileRepository;
    private systemLogsService: SystemLogsService;
    protected module = 'profile';

    constructor() {
        this.profileRepository = new ProfileRepository();
        this.systemLogsService = new SystemLogsService();
    }
    public async getAll(attributes?: any[]): Promise<any[]> {
        return this.profileRepository.getAll(attributes);
    }
    public async show(id: string): Promise<any> {
        return this.profileRepository.show(id);
    }
    public async getByUserId(userId: string): Promise<any> {
        return this.profileRepository.getByUserId(userId);
    }
    public async create(data: any, transaction?: any): Promise<any> {
        try {
            const profile = await this.profileRepository.create(data, transaction);
            if (!profile) {
                throw new Error("Profile not created");
            } else {
                const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: profile.id,
                action: ACTION.CREATE,
                data: data || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Profile created successfully.'
            };
            await this.systemLogsService.create(logData);
            }
            return profile;
        } catch (error: any) {
            log.error("Error creating profile:", error);
            throw new Error(error);
        }
    }
    public async update(id: string, data: any): Promise<any> {
        try {
            const profile = await this.profileRepository.update(id, data);
            if (!profile) {
                throw new Error("Profile not updated");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Profile updated successfully.'
                };
                await this.systemLogsService.create(logData);
            }
            return profile;
        } catch (error: any) {
            log.error("Error updating profile:", error);
            throw new Error(error);
        }
    }

    public async delete(id: string): Promise<any> {
        try {
            const profile = await this.profileRepository.delete(id);
            if (!profile) {
                throw new Error("Profile not found");
            } else {
                const logData = {
                    actioned_by: id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: {},
                    ip_address: "",
                    user_agent: "",
                    message: 'Profile deleted successfully.'
                };
                await this.systemLogsService.create(logData);
            }
            return profile;
        } catch (error: any) {
            log.error("Error deleting profile:", error);
            throw new Error(error);
        }
    }

    public async updateUserProfile(userId: string, profileData: any): Promise<any> {
        try {
            const updatedProfile = await this.profileRepository.updateUserProfile(userId, profileData);
            if (!updatedProfile) {
                return false;
            } else {
                const logData = {
                    actioned_by: profileData?.user?.id,
                    type: this.module,
                    type_id: updatedProfile.id,
                    action: ACTION.UPDATE,
                    data: profileData || {},
                    ip_address: profileData.ipAddress,
                    user_agent: profileData.userAgent,
                    message: 'User profile updated successfully.'
                };
                await this.systemLogsService.create(logData);
            }
            return updatedProfile;
        } catch (error: any) {
            log.error("Error updating user profile:", error);
            throw new Error(error);
        }
    }
}