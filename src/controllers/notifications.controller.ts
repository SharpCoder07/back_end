import { Request, Response } from "express";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { NotificationService } from "../services/notification.service";
import { CreateNotificationDto } from "../dto/notificaiton/create.notification.dto";
import { UpdateNotificationDto } from "../dto/notificaiton/update.notification.dto";

export class NotificationsController {
    private notificationService: NotificationService;
    constructor() {
        this.notificationService = new NotificationService();
    }

    public index = async(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const attributes = req.query || {};
            const notifications = await this.notificationService.getAll(attributes as any);
            return new SuccessResponse(res, HttpStatusCode.OK, notifications, "Notifications retrieved successfully");
        } catch (error:any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public show = async(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = parseInt(req.params.id);
            const notification = await this.notificationService.show(id);
            if (!notification) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Notification not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, notification, 'Notification retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getByUserId = async(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = parseInt(req.params.id);
            const notifications = await this.notificationService.getByUserId(id);
            if (!notifications) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Notifications not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, notifications, 'Notifications retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public create = async(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse |any> => {
        try {
            const data = req.body.data || {};
            const notificationDto = plainToClass(CreateNotificationDto, data);
            const errors = await validate(notificationDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const notification = await this.notificationService.create(notificationDto);
            return new SuccessResponse(res, HttpStatusCode.CREATED, notification, 'Notification created successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public delete = async(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = parseInt(req.params.id);
            const notification = await this.notificationService.delete(id, req.body.data || {});
            if (!notification) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Notification not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, notification, 'Notification deleted successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public markAsRead = async(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = parseInt(req.params.id);
            const notification = await this.notificationService.markAsRead(id, req.body.data || {});
            if (!notification) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Notification not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, notification, 'Notification marked as read successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}