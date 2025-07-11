import { Router } from "express";
import  { VisitExpensesController }  from "../controllers/visit.expense.controller";
import { checkPermission } from "../middlewares/check.permission";

const visitExpenseRoutes = Router();
const visitExpenseController = new VisitExpensesController();

visitExpenseRoutes.get("/", checkPermission('visit_expense', 'read'), visitExpenseController.findAll);
visitExpenseRoutes.get("/:id", checkPermission('visit_expense', 'view'), visitExpenseController.show);
visitExpenseRoutes.post("/", checkPermission('visit_expense', 'write'), visitExpenseController.create);
visitExpenseRoutes.put("/:id", checkPermission('visit_expense', 'edit'), visitExpenseController.update);
visitExpenseRoutes.delete("/:id", checkPermission('visit_expense', 'delete'), visitExpenseController.destroy);
visitExpenseRoutes.patch("/:id/approval", checkPermission('visit_expense', 'edit'), visitExpenseController.approval);

export default visitExpenseRoutes;