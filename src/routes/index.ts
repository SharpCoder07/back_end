import express, { Application, Router } from 'express';
import  proflingRouter  from "./profiling.routes";
import leadRoutes from "./lead.routes";
import customerRoutes from "./customer.routes";
import locationRoutes from './location.routes';
import companyRoutes from './company.routes';
import addressRoutes from './address.routes';

const app: Application = express();
app.use(express.json());
const routes = Router();

routes.use('/api', proflingRouter)
routes.use('/api', leadRoutes)
routes.use('/api', customerRoutes)
routes.use('/api', locationRoutes)
routes.use('/api', companyRoutes)
routes.use('/api', addressRoutes)

export default routes