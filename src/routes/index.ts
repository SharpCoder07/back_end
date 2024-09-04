import  proflingRouter  from "./profiling.routes";
import leadRoutes from "./lead.routes";
import customerRoutes from "./customer.routes";
import express, { Application, Router } from 'express';

const app: Application = express();
app.use(express.json());
const routes = Router();

routes.use('/api', proflingRouter)
routes.use('/api', leadRoutes)
routes.use('/api', customerRoutes)

export default routes