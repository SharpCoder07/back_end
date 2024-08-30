import  proflingRouter  from "./profiling.routes";
import router from "express";

const routes = router();
routes.use('/api', proflingRouter)

export default routes