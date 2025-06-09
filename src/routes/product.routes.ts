import { Router } from "express";
import { ProductsController } from "../controllers/products.controller";
import multer from "multer";
import { CheckJwt } from "../middlewares/check.jwt";
import { metadata } from "../middlewares/metadata";
import { checkPermission } from "../middlewares/check.permission";

const productRoutes = Router();
const productsController = new ProductsController();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // optional: 50MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'text/csv',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only CSV or Excel files are allowed'));
    }
  },
});

productRoutes.get('/list', productsController.productList);
productRoutes.get('/sku/:sku', productsController.getSku);
productRoutes.get("/", checkPermission('product', 'read'), productsController.index.bind(productsController));
productRoutes.get("/:id", checkPermission('product', 'view'), productsController.show.bind(productsController));
productRoutes.get('/category/:id', checkPermission('product', 'read'), productsController.getProductsByCategory.bind(productsController));
productRoutes.post("/", checkPermission('product', 'write'), productsController.create.bind(productsController));
productRoutes.put("/:id", checkPermission('product', 'edit'), productsController.update.bind(productsController));
productRoutes.post("/bulk/update", checkPermission('product', 'edit'), productsController.bulkUpdate.bind(productsController));
productRoutes.delete("/:id", checkPermission('product', 'delete'), productsController.delete.bind(productsController));
productRoutes.get('/upload', checkPermission('product', 'upload'), productsController.uploadFile.bind(productsController));
productRoutes.post('/import', upload.single("file"), metadata, CheckJwt.check, checkPermission('product', 'upload'), productsController.importProducts);
productRoutes.get('/dynamic/list', checkPermission('product', 'read'), productsController.getListByField);


export default productRoutes