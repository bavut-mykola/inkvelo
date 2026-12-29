import type { Request, Response } from "express";
import { validateAccountAndSessionId } from "./accountSettings.controllers.js";
import {
  deleteFile,
  emptyTrash,
  getRemovedFiles,
  removeFile,
  restoreFile,
} from "../services/trash.service.js";
import { fileIdSchema } from "../schemas/trash.schema.js";
import { AppError } from "../utils/AppError.js";

function fileIdResult(req: Request) {
  const fileId = fileIdSchema.safeParse(req.params);

  if (!fileId.success) {
    throw new AppError("invalid file id", 400);
  }

  return fileId;
}

export async function handleRemoveFile(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const fileId = fileIdResult(req);

  await removeFile(result.accountId, fileId.data.fileId);

  return res.status(204).end();
}

export async function handleGetRemovedFiles(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const filesResult = await getRemovedFiles(result.accountId);

  return res.status(200).json(filesResult);
}

export async function handleRestoreFile(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const fileId = fileIdResult(req);

  await restoreFile(result.accountId, fileId.data.fileId);

  return res.status(204).end();
}

export async function handleDeleteFile(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const fileId = fileIdResult(req);

  await deleteFile(result.accountId, fileId.data.fileId);

  return res.status(204).end();
}

export async function handleEmptyTrash(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  await emptyTrash(result.accountId);

  return res.status(204).end();
}
