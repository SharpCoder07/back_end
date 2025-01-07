import { Router } from "express";
import { ProductsController } from "../controllers/products.controller";

const productRoutes = Router();
const productsController = new ProductsController();

productRoutes.get("/products", productsController.index.bind(productsController));
productRoutes.get("/products/:id", productsController.show.bind(productsController));
productRoutes.get('/products-by-category/:id', productsController.getProductsByCategory.bind(productsController));
productRoutes.post("/products", productsController.create.bind(productsController));
productRoutes.put("/products/:id", productsController.update.bind(productsController));
productRoutes.delete("/products/:id", productsController.delete.bind(productsController));
productRoutes.get('/products-upload', productsController.uploadFile.bind(productsController));
productRoutes.get('/products/checksku/:sku', productsController.checkSku);
productRoutes.get('/products-list', productsController.productList);

export default productRoutes