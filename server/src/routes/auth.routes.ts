import { Router } from "express";

import {
  register,
  login,
  getMe,
  doLogOut,
  forgotPassword,
  handleResetPassword,
  handleLoginWithGoogle,
  handleLinkGoogleAccount,
} from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

export const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", doLogOut);
router.post("/forgot-password", forgotPassword);
router.post("/change-password", handleResetPassword);
router.post("/google", handleLoginWithGoogle);
router.post("/google/link", requireAuth, handleLinkGoogleAccount);

router.get("/me", requireAuth, getMe);
