import { Router } from "express";
import { CustomerController } from "../controllers/customer.controller";
import { CustomerService } from "../services/customer.service";
import { CustomerRepository } from "../repositories/customer.repository";
import multer from 'multer';
import path from "path";

const customerRoutes = Router();
const customerRepository = new CustomerRepository();
const customerService = new CustomerService(customerRepository);
const customerController = new CustomerController(customerService);
const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '..', 'public', 'uploads'))
    }

});

customerRoutes.get("/customer", customerController.index.bind(customerController));
customerRoutes.get("/customer/:id", customerController.show.bind(customerController));
customerRoutes.post("/customer", customerController.create.bind(customerController));
customerRoutes.put("/customer/:id", customerController.update.bind(customerController));
customerRoutes.delete("/customer/:id", customerController.delete.bind(customerController));

export default customerRoutes