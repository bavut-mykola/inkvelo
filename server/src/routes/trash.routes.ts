import { Router } from "express";

import {
  handleRemoveFile,
  handleGetRemovedFiles,
  handleRestoreFile,
  handleDeleteFile,
  handleEmptyTrash,
  handleRemoveFolder,
  handleGetRemovedFolders,
  handleRestoreFolder,
  handleDeleteFolder,
  handleRestoreAllTrash,
} from "../controllers/trash.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

export const trashRouter = Router();

trashRouter.delete("/:fileId", requireAuth, handleRemoveFile);
trashRouter.get("/files", requireAuth, handleGetRemovedFiles);
trashRouter.post("/:fileId", requireAuth, handleRestoreFile);
trashRouter.delete("/:fileId/permanent", requireAuth, handleDeleteFile);
trashRouter.delete("/files/empty", requireAuth, handleEmptyTrash);

trashRouter.delete("/folders/:folderId", requireAuth, handleRemoveFolder);
trashRouter.get("/folders", requireAuth, handleGetRemovedFolders);
trashRouter.post("/folders/:folderId", requireAuth, handleRestoreFolder);
trashRouter.delete(
  "/folders/:folderId/permanent",
  requireAuth,
  handleDeleteFolder,
);

trashRouter.post("/restore/all", requireAuth, handleRestoreAllTrash);
