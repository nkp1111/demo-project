import { Router } from "express";
import AuthRoute from "./auth/auth.route.js";
import CategoryRoute from "./category/category.route.js";
const router = Router();

router.use("/auth", AuthRoute);
router.use("/category", CategoryRoute);

export default router;
