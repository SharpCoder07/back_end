import "reflect-metadata";

import express from 'express';
import config from './config/config';
import database from './config/database';
import Routes from './routes/routes';
import cors from 'cors';

class App{
    public app: express.Application;
    public port: number | any;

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
            const host = typeof window !== 'undefined' ? window.location.hostname : process.env.APP_HOST;
            this.app.listen(this.port, () => {
                console.log('App is running on ' +  `${host}:${this.port}`);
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
        this.app.use(cors());
        // this.app.use(cookieParser());
        this.app.use(express.urlencoded({extended: true}));
        this.app.use(express.json());
        this.app.use(express.text());
    }
}

const app = new App();

export default app;