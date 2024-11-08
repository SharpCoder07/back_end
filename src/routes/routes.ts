import express from "express";
import authRoutes from "./auth.routes";
import healthRoutes from "./health.routes";
import userRoutes from "./user.routes";
import { CheckJwt } from "../middlewares/checkjwt";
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

export default class Routes{
    private app: express.Application;

    constructor(app: express.Application){
        this.app = app;
        this.init();
    }

    public init(): void{
        this.app.use('/api/v1/health', healthRoutes);
        this.app.use('/api/v1/auth', authRoutes);
        this.app.use('/api/v1/user', CheckJwt.check, userRoutes);
        this.app.use('/api/v1/role', CheckJwt.check, roleRoutes);
        this.app.use('/api/v1', proflingRoutes)
        this.app.use('/api/v1', leadRoutes)
        this.app.use('/api/v1', locationRoutes)
        this.app.use('/api/v1', companyRoutes)
        this.app.use('/api/v1', addressRoutes)
        this.app.use('/api/v1', configurationRoutes)
        this.app.use('/api/v1', departmentRoutes)
        this.app.use('/api/v1', designationRoutes)
        this.app.use('/api/v1', employeeRoutes)
        this.app.use('/api/v1', taskRoutes)
        this.app.use('/api/v1', moduleRoutes)
        this.app.use('/api/v1', systemLogsRoutes)
        this.app.use('/api/v1', callLogsRoutes)
        this.app.use('/api/v1', groupRoutes)
        this.app.use('/api/v1', checklistRoutes)
        this.app.use('/api/v1', planRoutes)
    }
}