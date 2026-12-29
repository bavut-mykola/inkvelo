import type { Request, Response } from "express";
import { validateAccountAndSessionId } from "./accountSettings.controllers.js";
import { removeFile } from "../services/trash.service.js";
import { fileIdSchema } from "../schemas/trash.schema.js";
import { AppError } from "../utils/AppError.js";

export async function handleRemoveFile(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const fileId = fileIdSchema.safeParse(req.params);

  if (!fileId.success) {
    throw new AppError("invalid file id", 400);
  }

  await removeFile(result.accountId, fileId.data.fileId);

  return res.status(204).end();
}
