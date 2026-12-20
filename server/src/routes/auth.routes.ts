import { Router } from "express";

import {
  register,
  login,
  getMe,
  doLogOut,
  forgotPassword,
  handleResetPassword,
} from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

export const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", doLogOut);
router.post("/forgot-password", forgotPassword);
router.post("/change-password", handleResetPassword);

router.get("/me", requireAuth, getMe);
