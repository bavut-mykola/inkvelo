import { Router } from "express";

import {
  handleRemoveFile,
  handleGetRemovedFiles,
  handleRestoreFile,
  handleDeleteFile,
  handleEmptyTrash,
} from "../controllers/trash.controller.js";

export const trashRouter = Router();

trashRouter.delete("/:fileId", handleRemoveFile);
trashRouter.get("/files", handleGetRemovedFiles);
trashRouter.post("/:fileId", handleRestoreFile);
trashRouter.delete("/:fileId/permanent", handleDeleteFile);
trashRouter.delete("/files/empty", handleEmptyTrash);
