import type { Request, Response } from "express";
import { validateAccountAndSessionId } from "./accountSettings.controllers.js";
import {
  deleteFile,
  emptyTrash,
  getRemovedFiles,
  removeFile,
  removeFolder,
  restoreFile,
} from "../services/trash.service.js";
import { fileIdSchema, folderIdSchema } from "../schemas/trash.schema.js";
import { AppError } from "../utils/AppError.js";

function fileIdResult(req: Request) {
  const fileId = fileIdSchema.safeParse(req.params);

  if (!fileId.success) {
    throw new AppError("invalid file id", 400);
  }

  return fileId;
}

function folderIdResult(req: Request) {
  const folderId = folderIdSchema.safeParse(req.params);

  if (!folderId.success) {
    throw new AppError("invalid folder id", 400);
  }

  return folderId;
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

export async function handleRemoveFolder(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const folderId = folderIdResult(req);

  await removeFolder(result.accountId, folderId.data.folderId);

  return res.status(204).end();
}
