import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware.js";

import {
  handleCreateFile,
  handleGetFiles,
  handleRenameFile,
} from "../controllers/workspace.controllers.js";

export const workspaceRouter = Router();

workspaceRouter.post("/files", requireAuth, handleCreateFile);
workspaceRouter.get("/files", requireAuth, handleGetFiles);
workspaceRouter.patch("/files/rename", requireAuth, handleRenameFile);
workspaceRouter.patch("/files/rename", requireAuth, handleRenameFile);
