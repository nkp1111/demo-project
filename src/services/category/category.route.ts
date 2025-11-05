import { Router } from "express";
import { categoryController } from "./category.controller.js";
import { authMiddleware } from "../../middleware/authCheck.middleware.js";

const router = Router();

router.use(authMiddleware);
router.route("/create-cat").post(categoryController.createCategory);
router.route("/get-all-cat").post(categoryController.getCategories);
router
  .route("/remove-cat")
  .post(authMiddleware, categoryController.removeCategory);
router
  .route("/update-cat")
  .post(authMiddleware, categoryController.updateCategory);

export default router;
