import { Router } from "express";

import { handleRemoveFile } from "../controllers/trash.controller.js";

export const trashRouter = Router();

trashRouter.delete("/:fileId", handleRemoveFile);
