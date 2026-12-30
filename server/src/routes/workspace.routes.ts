import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware.js";

import {
  handleCreateFile,
  handleGetFiles,
  handleRenameFile,
  handleCreateFolder,
  handleLoadFolders,
  handleDuplicateFile,
  handleRenameFolder,
  handleDuplicateFolder,
} from "../controllers/workspace.controllers.js";

export const workspaceRouter = Router();

workspaceRouter.post("/files", requireAuth, handleCreateFile);
workspaceRouter.get("/files", requireAuth, handleGetFiles);
workspaceRouter.patch("/files/rename", requireAuth, handleRenameFile);
workspaceRouter.post("/folders", requireAuth, handleCreateFolder);
workspaceRouter.get("/folders", requireAuth, handleLoadFolders);
workspaceRouter.post("/files/duplicate", requireAuth, handleDuplicateFile);

workspaceRouter.patch("/folders/rename", requireAuth, handleRenameFolder);
workspaceRouter.post("/folders/duplicate", requireAuth, handleDuplicateFolder);
