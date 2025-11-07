import express from "express";
import authRoutes from "./auth.routes";
import healthRoutes from "./health.routes";
import userRoutes from "./user.routes";
import { CheckJwt } from "../middlewares/check.jwt";
import  proflingRoutes  from "./profiling.routes";
import leadRoutes from "./lead.routes";
import locationRoutes from './location.routes';
import companyRoutes from './company.routes';
import addressRoutes from './address.routes';
import configurationRoutes from './configurations.routes';
import departmentRoutes from './department.routes';
import designationRoutes from './designation.routes';
import employeeRoutes from './employee.routes';
import taskRoutes from './task.routes';
import moduleRoutes from './module.routes';
import systemLogsRoutes from './system.logs.routes';
import roleRoutes from "./role.routes";
import callLogsRoutes from "./calllogs.routes";
import groupRoutes from "./groups.routes";
import checklistRoutes from "./checklist.routes";
import planRoutes from "./plans.routes";
import subscriptionRoutes from "./subscription.routes";
import categoryRoutes from "./category.routes";
import productRoutes from "./product.routes";
import customerRoutes from "./customer.routes";
import permissionRoutes from "./permission.routes";
import subscriptionTicketRoutes from "./subscription.ticket.routes";
import productTicketRoutes from "./product.ticket.routes";
import replyRoutes from "./reply.routes";
import feedbackRoutes from "./feedback.routes";
import feedbackLinksRoutes from "./feedback.link.routes";
import gatepassRouter from "./gatepass.routes";
import anonymousTicketRoutes from "./anonymous.ticket.routes";
import notificationRoutes from "./notification.routes";
import customerProductRoutes from "./customer.product.routes";
import fieldVisitRoutes from "./field.visit.routes";
import vendorRoutes from "./vendor.routes";
import techVisitRoutes from "./tech.visit.routes";
import visitExpenseRoutes from "./visit.expense.routes";
import profileRoutes from "./profile.routes";
import customCategoryRoutes from "./custom.category.routes";
import tagsRoutes from "./tags.routes";
import entityTagRoutes from "./entity.tag.routes";
import industryTypeRoutes from "./industry.type.routes";
import companyTypeRoutes from "./company.type.route";
import sourceRoutes from "./source.routes";

export default class Routes{
    private app: express.Application;

    constructor(app: express.Application){
        this.app = app;
        this.init();
    }

    public init(): void{
        this.app.use('/api/v1/health', healthRoutes);
        this.app.use('/api/v1/feedbacks', feedbackRoutes)
        this.app.use('/api/v1/feedback-links', feedbackLinksRoutes)
        this.app.use('/api/v1/auth', authRoutes);
        this.app.use('/api/v1/user', CheckJwt.check, userRoutes);
        this.app.use('/api/v1/role', CheckJwt.check, roleRoutes);
        this.app.use('/api/v1/permission', CheckJwt.check, permissionRoutes);
        this.app.use('/api/v1/profiling', CheckJwt.check, proflingRoutes)
        this.app.use('/api/v1/lead', CheckJwt.check, leadRoutes)
        this.app.use('/api/v1/location', CheckJwt.check, locationRoutes)
        this.app.use('/api/v1/company', CheckJwt.check, companyRoutes)
        this.app.use('/api/v1/:type/address', CheckJwt.check, addressRoutes)
        this.app.use('/api/v1/configurations', CheckJwt.check, configurationRoutes)
        this.app.use('/api/v1/department', CheckJwt.check, departmentRoutes)
        this.app.use('/api/v1/designation', CheckJwt.check, designationRoutes)
        this.app.use('/api/v1/employee', CheckJwt.check, employeeRoutes)
        this.app.use('/api/v1/tasks', CheckJwt.check, taskRoutes)
        this.app.use('/api/v1/modules', CheckJwt.check, moduleRoutes)
        this.app.use('/api/v1/system-logs', CheckJwt.check, systemLogsRoutes)
        this.app.use('/api/v1/call-logs', CheckJwt.check, callLogsRoutes)
        this.app.use('/api/v1/groups', CheckJwt.check, groupRoutes)
        this.app.use('/api/v1/checklists', CheckJwt.check, checklistRoutes)
        this.app.use('/api/v1/plans', CheckJwt.check, planRoutes)
        this.app.use('/api/v1/subscriptions', CheckJwt.check, subscriptionRoutes)
        this.app.use('/api/v1/categories', CheckJwt.check, categoryRoutes)
        this.app.use('/api/v1/products', CheckJwt.check, productRoutes)
        this.app.use('/api/v1/customers', CheckJwt.check, customerRoutes)
        this.app.use('/api/v1/custom-categories', CheckJwt.check, customCategoryRoutes);
        this.app.use('/api/v1/vendor', CheckJwt.check, vendorRoutes)
        this.app.use('/api/v1/subscription-tickets', CheckJwt.check, subscriptionTicketRoutes)
        this.app.use('/api/v1/product-tickets', CheckJwt.check, productTicketRoutes)
        this.app.use('/api/v1/replies', CheckJwt.check, replyRoutes)
        this.app.use('/api/v1/gatepass', CheckJwt.check, gatepassRouter)
        this.app.use('/api/v1/anonymous-tickets', CheckJwt.check, anonymousTicketRoutes)
        this.app.use('/api/v1/notifications', CheckJwt.check, notificationRoutes)
        this.app.use('/api/v1/customer-orders', CheckJwt.check, customerProductRoutes)
        this.app.use('/api/v1/field-visits', CheckJwt.check, fieldVisitRoutes)
        this.app.use('/api/v1/tech-visits', CheckJwt.check, techVisitRoutes)
        this.app.use('/api/v1/visit-expenses', CheckJwt.check, visitExpenseRoutes)
        this.app.use('/api/v1/profile', CheckJwt.check, profileRoutes);
        this.app.use('/api/v1/tags', CheckJwt.check, tagsRoutes);
        this.app.use('/api/v1/entity-tags', CheckJwt.check, entityTagRoutes);
        this.app.use('/api/v1/industry-types', CheckJwt.check, industryTypeRoutes);
        this.app.use('/api/v1/company-types', CheckJwt.check, companyTypeRoutes);
        this.app.use('/api/v1/sources', CheckJwt.check, sourceRoutes);
    }
}