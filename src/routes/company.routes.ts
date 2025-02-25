import { Router } from "express";
import { CompaniesController } from "../controllers/companies.controller";
import  CompanyService  from "../services/company.service";
import  CompanyRepository  from "../repositories/company.repository";
import multer from 'multer';
import path from "path";
import fs from 'fs';
import { checkPermission } from "../middlewares/check.permission";

const companyRoutes = Router();
const companiesController = new CompaniesController();
const storage = multer.diskStorage({
    destination: (req: any, file: any, cb: (arg0: null, arg1: string) => void) => {
        const uploadPath = path.join(__dirname, '..', 'public', 'uploads/companies');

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


companyRoutes.get('/', checkPermission('company', 'read'), companiesController.findAll.bind(companiesController));
companyRoutes.get('/:id', checkPermission('plan', 'view'), companiesController.show.bind(companiesController));
companyRoutes.post('/', checkPermission('plan', 'write'), companiesController.create.bind(companiesController));
companyRoutes.put('/:id', checkPermission('plan', 'edit'), companiesController.update.bind(companiesController));
companyRoutes.delete('/:id', checkPermission('plan', 'delete'), companiesController.delete.bind(companiesController));
companyRoutes.get('/list', checkPermission('plan', 'read'), companiesController.companyList.bind(companiesController));
companyRoutes.post('/upload', upload.single('file'), checkPermission('plan', 'upload'), companiesController.uploadFile.bind(companiesController));

export default companyRoutes;