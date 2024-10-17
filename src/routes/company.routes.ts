import { Router } from "express";
import { CompaniesController } from "../controllers/companies.controller";
import  CompanyService  from "../services/company.service";
import  CompanyRepository  from "../repositories/company.repository";
import multer from 'multer';
import path from "path";
import fs from 'fs';
import { CheckJwt } from '../middlewares/checkjwt';

const companyRoutes = Router();
const companyRepository = new CompanyRepository();
const companyService = new CompanyService(companyRepository);
const companiesController = new CompaniesController(companyService);
const storage = multer.diskStorage({
    destination: (req: any, file: any, cb: (arg0: null, arg1: string) => void) => {
        const uploadPath = path.join(__dirname, '..', 'public', 'uploads/company');

        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }

        cb(null, uploadPath);
    },

    filename: (req: any, file: { originalname: string; }, cb: (arg0: null, arg1: string) => void) => {
        const timestamp = Date.now();
        const ext = path.extname(file.originalname);
        const baseName = path.basename(file.originalname, ext);
        cb(null, `${baseName}-${timestamp}${ext}`);
    }
});

const upload = multer({ storage: storage });


companyRoutes.get('/company', CheckJwt.check, companiesController.companyTable.bind(companiesController));
companyRoutes.get('/company/:id', CheckJwt.check, companiesController.show.bind(companiesController));
companyRoutes.post('/company', CheckJwt.check, companiesController.create.bind(companiesController));
companyRoutes.put('/company/:id', CheckJwt.check, companiesController.update.bind(companiesController));
companyRoutes.delete('/company/:id', CheckJwt.check, companiesController.delete.bind(companiesController));
companyRoutes.post('/company/upload', upload.single('file'), CheckJwt.check, companiesController.uploadFile.bind(companiesController));

export default companyRoutes;