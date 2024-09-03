import  proflingRouter  from "./profiling.routes";
import leadRoutes from "./lead.routes";
import express, { Application, Router } from 'express';

const app: Application = express();
app.use(express.json());
const routes = Router();

routes.use('/api', proflingRouter)
routes.use('/api', leadRoutes)

export default routes