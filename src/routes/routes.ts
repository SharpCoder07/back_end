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
        console.log("start server")
        this.app.use('/api/v1/health', healthRoutes);
        console.log("running server")
        // this.app.use('/api/v1/auth', authRoutes);
        // this.app.use('/api/v1/user', CheckJwt.check, userRoutes);
        // this.app.use('/api', CheckJwt.check, proflingRoutes)
        // this.app.use('/api', CheckJwt.check, leadRoutes)
        // this.app.use('/api', CheckJwt.check, locationRoutes)
        // this.app.use('/api', CheckJwt.check, companyRoutes)
        // this.app.use('/api', CheckJwt.check, addressRoutes)
        // this.app.use('/api', CheckJwt.check, configurationRoutes)
        // this.app.use('/api', CheckJwt.check, departmentRoutes)
        // this.app.use('/api', CheckJwt.check, designationRoutes)
        // this.app.use('/api', CheckJwt.check, employeeRoutes)
        // this.app.use('/api', CheckJwt.check, taskRoutes)
        // this.app.use('/api', CheckJwt.check, moduleRoutes)    
    }
}