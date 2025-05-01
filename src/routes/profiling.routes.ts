import { Router } from "express";
import { ProfilingsController } from '../controllers/profilings.controller';
import multer from "multer";
import path from "path";
import { metadata } from "../middlewares/metadata";
import { CheckJwt } from "../middlewares/check.jwt";
import { checkPermission } from "../middlewares/check.permission";
import fs from "fs";

const profilingRoutes = Router();

const profilingsController = new ProfilingsController();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadPath = path.join(__dirname, '..', 'public', 'uploads/', 'profilings');
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

profilingRoutes.get('/', checkPermission('profiling', 'read'), profilingsController.index.bind(profilingsController));
profilingRoutes.get('/:id', checkPermission('profiling', 'view'), profilingsController.show.bind(profilingsController));
profilingRoutes.post('/', checkPermission('profiling', 'write'), profilingsController.create.bind(profilingsController));
profilingRoutes.put('/:id', checkPermission('profiling', 'edit'), profilingsController.update.bind(profilingsController));
profilingRoutes.delete('/:id', checkPermission('profiling', 'delete'), profilingsController.delete.bind(profilingsController));
profilingRoutes.post('/upload', upload.single('file'), metadata, CheckJwt.check, checkPermission('profiling', 'upload'), profilingsController.uploadFile.bind(profilingsController));
profilingRoutes.post('/change-status/:id', checkPermission('profiling', 'change_field'), profilingsController.changeStatus.bind(profilingsController));
profilingRoutes.post('/assign/:id', checkPermission('profiling', 'assign'), profilingsController.assignProfilingToUser.bind(profilingsController));
profilingRoutes.get('/dynamic/list', checkPermission('profiling', 'read'), profilingsController.getListByField);

export default profilingRoutes;