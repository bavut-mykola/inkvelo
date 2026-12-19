import { Router } from "express";

import {
  register,
  login,
  getMe,
  doLogOut,
} from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

export const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", doLogOut);

router.get("/me", requireAuth, getMe);
