import "reflect-metadata";

import express from 'express';
import config from './config/config';
import database from './config/database';
import Routes from './routes/routes';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';


import { metadata } from './middlewares/metadata';
import { errorHandler } from "./middlewares/error.handler";
import { startGraphQLServer } from "./graphql/server";

class App{
    public app: express.Application;
    public port: number | any;
    public host: any = typeof window !== 'undefined' ? window.location.hostname : process.env.APP_HOST;;

    constructor(){
        this.app = express();
        this.port = config.PORT;
        this.middlewares();
        this.init();
        this.dbconnect();
        this.app.use(errorHandler);
    }

    private init(): void{
        new Routes(this.app);
        startGraphQLServer(this.app).then(() => {
            console.log("GraphQL server started successfully");
        }).catch((error) => {
            console.error("Error starting GraphQL server:", error);
        });
        this.start();
    }

    public start(): void{
        try{
            this.app.listen(this.port, '0.0.0.0', () => {
                console.log('App backend is running on ' +  `${this.host}:${this.port}`);
            })
        }catch(error){
            console.log(error);
            process.exit(1);
        }
    }

    public async dbconnect(): Promise<void>{
        try{
           const connect = await database.authenticate();
           console.log("Successfully connected");
        }catch(error){
            console.log("Error in connection", error)
            console.log(error);
        }
    }

    public middlewares(): void{
        console.log("App url is " + `http://${this.host}:${process.env.APP_PORT}`);
        this.app.use(cors({ 
            origin: [
                `http://${this.host}:${process.env.APP_PORT}`, 
                `https://${this.host}`, 
                'https://wroffycrm.com', 
                'https://dev.wroffycrm.com', 
                'http://worldtimeapi.org'
            ], 
            credentials: true,
            methods: 'GET, POST, PUT, PATCH, DELETE', 
            allowedHeaders: ['Content-Type, Authorization, Cache-Control'],
        }));
        this.app.use(cookieParser());
        this.app.use(express.urlencoded({extended: true}));
        this.app.use(express.json());
        this.app.use(express.text());
        this.app.use(metadata);
        this.app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

    }
}

const app = new App();

export default app;