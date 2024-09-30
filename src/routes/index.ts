import express, { Application, Router } from 'express';
import  proflingRouter  from "./profiling.routes";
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


const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const routes = Router();

routes.use('/api', proflingRouter)
routes.use('/api', leadRoutes)
routes.use('/api', locationRoutes)
routes.use('/api', companyRoutes)
routes.use('/api', addressRoutes)
routes.use('/api', configurationRoutes)
routes.use('/api', departmentRoutes)
routes.use('/api', designationRoutes)
routes.use('/api', employeeRoutes)
routes.use('/api', taskRoutes)
routes.use('/api', moduleRoutes)

export default routes