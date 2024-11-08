import "reflect-metadata";

import express from 'express';
import config from './config/config';
import database from './config/database';
import Routes from './routes/routes';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import { requestMetadataMiddleware } from './middlewares/request.metadata.middleware';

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
    }

    private init(): void{
        new Routes(this.app);
        this.start();
    }

    public start(): void{
        try{
            this.app.listen(this.port, '::', () => {
                console.log('App is running on ' +  `${this.host}:${this.port}`);
            })
        }catch(error){
            console.log(error);
            process.exit(1); // Exits the process with an error status code
        }
    }

    public async dbconnect(): Promise<void>{
        try{
            await database.authenticate();
        }catch(error){
            console.log(error);
        }
    }

    public middlewares(): void{
        console.log("url is " + `http://${this.host}:${process.env.APP_PORT}`);
        this.app.use(cors({ 
            origin: [ `http://${this.host}:${process.env.APP_PORT}`, 'http://worldtimeapi.org'], 
            methods: 'GET, POST, PUT, PATCH, DELETE', 
            allowedHeaders: 'Content-Type, Authorization',
            credentials: true,
        }));
        this.app.use(cookieParser());
        this.app.use(express.urlencoded({extended: true}));
        this.app.use(express.json());
        this.app.use(express.text());
        this.app.use(requestMetadataMiddleware);
    }
}

const app = new App();

export default app;