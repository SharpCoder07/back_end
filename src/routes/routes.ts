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
        this.app.use('/api', proflingRoutes)
        this.app.use('/api', leadRoutes)
        this.app.use('/api', locationRoutes)
        this.app.use('/api', companyRoutes)
        this.app.use('/api', addressRoutes)
        this.app.use('/api', configurationRoutes)
        this.app.use('/api', departmentRoutes)
        this.app.use('/api', designationRoutes)
        this.app.use('/api', employeeRoutes)
        this.app.use('/api', taskRoutes)
        this.app.use('/api', moduleRoutes)    
    }
}