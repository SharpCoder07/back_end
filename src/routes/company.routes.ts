import { Router } from "express";
import { CompanyController } from "../controllers/company.controller";
import  CompanyService  from "../services/company.service";
import  CompanyRepository  from "../repositories/company.repository";
import multer from 'multer';
import path from "path";
import fs from 'fs';

const companyRoutes = Router();
const companyRepository = new CompanyRepository();
const companyService = new CompanyService(companyRepository);
const companyController = new CompanyController(companyService);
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


companyRoutes.get('/company', companyController.index.bind(companyController));
companyRoutes.get('/company/:id', companyController.show.bind(companyController));
companyRoutes.post('/company', companyController.create.bind(companyController));
companyRoutes.put('/company/:id', companyController.update.bind(companyController));
companyRoutes.delete('/company/:id', companyController.delete.bind(companyController));
companyRoutes.post('/company/upload', upload.single('file'), companyController.uploadFile.bind(companyController));
companyRoutes.post('/company-table', companyController.companyTable.bind(companyController));

export default companyRoutes;