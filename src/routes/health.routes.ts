import { Router } from "express";

const healthRoutes = Router();

healthRoutes.get('/', (req, res) => {
    res.send( "Health is good");
});

export default healthRoutes;