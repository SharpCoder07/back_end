import { Router } from "express";
import { CompanyController } from "../controllers/company.controller";
import  CompanyService  from "../services/company.service";
import  CompanyRepository  from "../repositories/company.repository";
import multer from 'multer';
import path from "path";
import fs from 'fs';
import { CheckJwt } from "../middlewares/checkjwt";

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


companyRoutes.get('/company', CheckJwt.check, companyController.index.bind(companyController));
companyRoutes.get('/company/:id', CheckJwt.check, companyController.show.bind(companyController));
companyRoutes.post('/company', CheckJwt.check, companyController.create.bind(companyController));
companyRoutes.put('/company/:id', CheckJwt.check, companyController.update.bind(companyController));
companyRoutes.delete('/company/:id', CheckJwt.check, companyController.delete.bind(companyController));
companyRoutes.post('/company/upload', upload.single('file'), CheckJwt.check, companyController.uploadFile.bind(companyController));
companyRoutes.post('/company-table', CheckJwt.check, companyController.companyTable.bind(companyController));

export default companyRoutes;