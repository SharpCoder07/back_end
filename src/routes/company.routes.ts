import { Router } from "express";
import { CompanyController } from "../controllers/company.controller";
import  CompanyService  from "../services/company.service";
import  CompanyRepository  from "../repositories/company.repository";
import multer from 'multer';
import path from "path";

const companyRoutes = Router();
const companyRepository = new CompanyRepository();
const companyService = new CompanyService(companyRepository);
const companyController = new CompanyController(companyService);
const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '..', 'public', 'uploads'))
    },

    filename: (req, file, cb) => {
        cb(null, file.originalname)
    }

});
const upload = multer({ storage: storage });

companyRoutes.get('/company', companyController.index.bind(companyController));
companyRoutes.get('/company/:id', companyController.show.bind(companyController));
companyRoutes.post('/company', companyController.create.bind(companyController));
companyRoutes.put('/company/:id', companyController.update.bind(companyController));
companyRoutes.delete('/company/:id', companyController.delete.bind(companyController));
companyRoutes.post('/company/upload', upload.single('file'), companyController.uploadFile.bind(companyController));
companyRoutes.post('/company-table', companyController.companyTable.bind(companyController));

export default companyRoutes;