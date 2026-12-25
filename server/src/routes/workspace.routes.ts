import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware.js";

import { handleCreateFile } from "../controllers/workspace.controllers.js";

export const workspaceRouter = Router();

workspaceRouter.post("/files", requireAuth, handleCreateFile);
