import { Router } from "express";
import { signup, login, googleLogin } from "../controllers/auth.controller.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { signupSchema, loginSchema, googleLoginSchema } from "../models/auth.schema.js";
import { loginLimiter } from "../middleware/rateLimiter.js";

const router = Router();

router.post("/signup", validateBody(signupSchema), signup);
router.post("/login", loginLimiter, validateBody(loginSchema), login);
router.post("/google", loginLimiter, validateBody(googleLoginSchema), googleLogin);

export default router;
