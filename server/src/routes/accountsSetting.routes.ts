import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware.js";

import {
  handleNameChange,
  handleStartReauthChallenge,
  handleRequestEmailChange,
  handleConfirmEmailChange,
  handleRemoveAccount,
  handleUnlinkGoogleAccount,
  handleChangePassword,
} from "../controllers/accountSettings.controllers.js";

export const accountRouter = Router();

accountRouter.patch("/account-name", requireAuth, handleNameChange);
accountRouter.post(
  "/reauth/challenge",
  requireAuth,
  handleStartReauthChallenge,
);
accountRouter.post(
  "/email/change/request",
  requireAuth,
  handleRequestEmailChange,
);

accountRouter.post("/email/change/confirm", handleConfirmEmailChange);
accountRouter.delete("/delete", requireAuth, handleRemoveAccount);
accountRouter.delete("/google/unlink", requireAuth, handleUnlinkGoogleAccount);
accountRouter.patch("/password/change", requireAuth, handleChangePassword);
