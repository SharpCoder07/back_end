import  proflingRouter  from "./profiling.routes";
import express, { Application, Router } from 'express';

const app: Application = express();
app.use(express.json());
const routes = Router();

routes.use('/api', proflingRouter)

export default routes