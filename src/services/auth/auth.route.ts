import { Router } from "express";
import { authController } from "./auth.controller.js";
import { authMiddleware } from "../../middleware/authCheck.middleware.js";

const router = Router();

router.route("/register").post(authController.register);
router.route("/login").post(authController.login);
router.route("/get-user").post(authMiddleware, authController.getUser);

export default router;
