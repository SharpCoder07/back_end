import { ProfileService } from "../services/profile.service";
import { Request, Response } from "express";
import { log } from "../config/logger.config";
import { validate } from "class-validator";
import { CreateProfileDto } from "../dto/profile/create.profile.dto";
import { UpdateProfileDto } from "../dto/profile/update.profile.dto";
import { plainToClass } from "class-transformer";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { HttpStatusCode } from "../utils/http.status.code";

export class ProfilesController {
    private profileService: ProfileService;

    constructor() {
        this.profileService = new ProfileService();
    }

    public getAll = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const attributes = req.query || {};
            const profiles = await this.profileService.getAll(attributes as any);
            return new SuccessResponse(res, HttpStatusCode.OK, profiles, "Profiles retrieved successfully");
        } catch (error: any) {
            log.error("Error retrieving profiles:", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public show = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const profileId = req.params.id;
            const profile = await this.profileService.show(profileId);
            if (!profile) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profile not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, profile, "Profile retrieved successfully");
        } catch (error: any) {
            log.error("Error retrieving profile:", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getByUserId = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const userId = req.params.id;
            const profile = await this.profileService.getByUserId(userId);
            if (!profile) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profile not found for the user");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, profile, "Profile retrieved successfully for the user");
        } catch (error: any) {
            log.error("Error retrieving profile by user ID:", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public create = async (req: Request, res: Response): Promise<SuccessResponse | ValidationErrorResponse | ErrorResponse | any> => {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CreateProfileDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const profile = await this.profileService.create(dto);
            return new SuccessResponse(res, HttpStatusCode.CREATED, profile, "Profile created successfully");
        } catch (error: any) {
            log.error("Error creating profile:", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public update = async (req: Request, res: Response): Promise<SuccessResponse | ValidationErrorResponse | ErrorResponse | any> => {
        try {
            const profileId = req.params.id;
            const data = req.body.data || {};
            const updateDto = plainToClass(UpdateProfileDto, data);
            const errors = await validate(updateDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors, "Validation errors occurred");
            }
            const updatedProfile = await this.profileService.update(profileId, updateDto);
            if (!updatedProfile) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profile not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, updatedProfile, "Profile updated successfully");
        } catch (error: any) {
            log.error("Error updating profile:", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public delete = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const profileId = req.params.id;
            const deletedProfile = await this.profileService.delete(profileId);
            if (!deletedProfile) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Profile not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, deletedProfile, "Profile deleted successfully");
        } catch (error: any) {
            log.error("Error deleting profile:", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}