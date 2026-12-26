import type { Request, Response } from "express";
import { validateAccountAndSessionId } from "./accountSettings.controllers.js";
import {
  createFile,
  getUserFiles,
  renameUserFile,
} from "../services/files.service.js";
import { renameFileSchema } from "../schemas/workspace.schemas.js";
import { AppError } from "../utils/AppError.js";

export async function handleCreateFile(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const fileResult = await createFile(result.accountId);

  return res.status(201).json(fileResult);
}

export async function handleGetFiles(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const filesResult = await getUserFiles(result.accountId);

  return res.status(200).json(filesResult);
}

export async function handleRenameFile(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const nameResult = renameFileSchema.safeParse(req.body);

  if (!nameResult.success) {
    throw new AppError("invalid data", 400);
  }

  const renameResult = await renameUserFile(
    result.accountId,
    nameResult.data.name,
    nameResult.data.fileId,
  );

  return res.status(200).json(renameResult);
}
