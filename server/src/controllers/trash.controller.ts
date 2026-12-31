import type { Request, Response } from "express";
import { validateAccountAndSessionId } from "./accountSettings.controllers.js";
import {
  deleteFile,
  deleteFolder,
  emptyTrash,
  getRemovedFiles,
  getRemovedFolders,
  removeFile,
  removeFolder,
  restoreAllTrash,
  restoreFile,
  restoreFolder,
} from "../services/trash.service.js";
import { fileIdSchema, folderIdSchema } from "../schemas/trash.schema.js";
import { AppError } from "../utils/AppError.js";

function fileIdResult(req: Request) {
  const fileId = fileIdSchema.safeParse(req.params);

  if (!fileId.success) {
    throw new AppError("invalid file id", 400);
  }

  return fileId.data.fileId;
}

function folderIdResult(req: Request) {
  const folderId = folderIdSchema.safeParse(req.params);

  if (!folderId.success) {
    throw new AppError("invalid folder id", 400);
  }

  return folderId.data.folderId;
}

async function handleTrashAction(
  req: Request,
  res: Response,
  validateId: (req: Request) => string,
  action: (accountId: string, itemId: string) => Promise<void>,
) {
  const result = validateAccountAndSessionId(req);

  const itemId = validateId(req);

  await action(result.accountId, itemId);

  return res.status(204).end();
}

async function handleAllTrashAction(
  req: Request,
  res: Response,
  action: (accountId: string) => Promise<void>,
) {
  const result = validateAccountAndSessionId(req);

  await action(result.accountId);

  return res.status(204).end();
}

export async function handleRemoveFile(req: Request, res: Response) {
  return handleTrashAction(req, res, fileIdResult, removeFile);
}

export async function handleGetRemovedFiles(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const filesResult = await getRemovedFiles(result.accountId);

  return res.status(200).json(filesResult);
}

export async function handleRestoreFile(req: Request, res: Response) {
  await handleTrashAction(req, res, fileIdResult, restoreFile);
}

export async function handleDeleteFile(req: Request, res: Response) {
  await handleTrashAction(req, res, fileIdResult, deleteFile);
}

export async function handleEmptyTrash(req: Request, res: Response) {
  await handleAllTrashAction(req, res, emptyTrash);
}

export async function handleRemoveFolder(req: Request, res: Response) {
  await handleTrashAction(req, res, folderIdResult, removeFolder);
}

export async function handleGetRemovedFolders(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const foldersResult = await getRemovedFolders(result.accountId);

  return res.status(200).json(foldersResult);
}

export async function handleRestoreFolder(req: Request, res: Response) {
  await handleTrashAction(req, res, folderIdResult, restoreFolder);
}

export async function handleDeleteFolder(req: Request, res: Response) {
  await handleTrashAction(req, res, folderIdResult, deleteFolder);
}

export async function handleRestoreAllTrash(req: Request, res: Response) {
  await handleAllTrashAction(req, res, restoreAllTrash);
}
