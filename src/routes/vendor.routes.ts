import { Router } from "express";
import { vendorController } from "../controllers/vendors.controller";
import { checkPermission } from "../middlewares/check.permission";
import multer from "multer";
import { metadata } from "../middlewares/metadata";
import { CheckJwt } from "../middlewares/check.jwt";

const vendorRoutes = Router();
const vendorsController = new vendorController();

// const upload = multer({
//   storage: multer.memoryStorage(),
//   limits: { fileSize: 50 * 1024 * 1024 }, // optional: 50MB limit
//   fileFilter: (req, file, cb) => {
//     const allowedTypes = [
//       'text/csv',
//       'application/vnd.ms-excel',
//       'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
//     ];
//     if (allowedTypes.includes(file.mimetype)) {
//       cb(null, true);
//     } else {
//       cb(new Error('Only CSV or Excel files are allowed'));
//     }
//   },
// });

// vendorRoutes.post('/import', upload.single('file'), metadata, CheckJwt.check, checkPermission('vendor', 'import'), vendorsController.import);
vendorRoutes.get('/list', vendorsController.vendorList.bind(vendorsController));
// vendorRoutes.get('/', checkPermission('vendor', 'read'), vendorsController.index.bind(vendorsController));
// vendorRoutes.get('/details/:id', vendorsController.getDetailsById.bind(vendorsController));
// vendorRoutes.get('/:id', checkPermission('vendor', 'view'), vendorsController.show.bind(vendorsController));
// vendorRoutes.post('/', checkPermission('vendor', 'write'), vendorsController.create.bind(vendorsController));
// vendorRoutes.put('/:id', checkPermission('vendor', 'edit'), vendorsController.update.bind(vendorsController));
// vendorRoutes.delete('/:id', checkPermission('vendor', 'delete'), vendorsController.delete.bind(vendorsController));
// vendorRoutes.post('/products', checkPermission('vendor_product', 'write'), vendorsController.createvendorProduct.bind(vendorsController));
// vendorRoutes.get('/products/:id', checkPermission('vendor_product', 'view'), vendorsController.showvendorProduct.bind(vendorsController));
// vendorRoutes.put('/products/:id', checkPermission('vendor_product', 'edit'), vendorsController.updatevendorProduct.bind(vendorsController));
// vendorRoutes.get('/products-list/:id', checkPermission('vendor_product', 'read'), vendorsController.listvendorProduct);
// vendorRoutes.get('/valid-products-list/:id', checkPermission('vendor_product', 'read'), vendorsController.fetchValidvendorProducts);
// vendorRoutes.get('/dynamic/list', checkPermission('vendor', 'read'), vendorsController.getListByField);
// vendorRoutes.get('/latest/plan/:id', checkPermission('vendor', 'read'), vendorsController.latestPlan);
// vendorRoutes.get('/send-email/:id', checkPermission('vendor', 'read'), vendorsController.sendEmail);
// vendorRoutes.post('/change/status/:id', checkPermission('vendor', 'change_field'), vendorsController.changeStatus);


export default vendorRoutes;