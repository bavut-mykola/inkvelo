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
  signUpWithGoogle,
} from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

export const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", doLogOut);
router.post("/forgot-password", forgotPassword);
router.post("/change-password", handleResetPassword);
router.post("/login-google", handleLoginWithGoogle);
router.post("/google/link", requireAuth, handleLinkGoogleAccount);
router.post("/register-google", signUpWithGoogle);

router.get("/me", requireAuth, getMe);
