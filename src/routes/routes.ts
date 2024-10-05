import express from "express";
import authRoutes from "./auth.routes";
import healthRoutes from "./health.routes";
import userRoutes from "./user.routes";
import { CheckJwt } from "../middlewares/checkjwt";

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
    }
}