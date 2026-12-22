import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware.js";

import {
  handleNameChange,
  handleStartReauthChallenge,
} from "../controllers/accountSettings.controllers.js";

export const accountRouter = Router();

accountRouter.patch("/account-name", requireAuth, handleNameChange);
accountRouter.post(
  "/reauth/challenge",
  requireAuth,
  handleStartReauthChallenge,
);
