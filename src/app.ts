import "reflect-metadata";

import express from 'express';
import config from './config/config';
import database from './config/database';
import Routes from './routes/routes';

class App{
    public app: express.Application;
    public port: string | undefined;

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
            this.app.listen(this.port, () => {
                console.log('App is running on ' +  `http://127.0.0.1:${this.port}`);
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
        // this.app.use(cookieParser());
        this.app.use(express.urlencoded({extended: true}));
        this.app.use(express.json());
        this.app.use(express.text());
    }
}

const app = new App();

export default app;

function cookieParser(): any {
    throw new Error('Function not implemented.');
}
