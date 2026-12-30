import type { Request, Response } from "express";
import { validateAccountAndSessionId } from "./accountSettings.controllers.js";
import {
  createFile,
  createFolder,
  duplicateDesignFile,
  duplicateFolder,
  getUserFiles,
  loadFolders,
  renameFolder,
  renameUserFile,
} from "../services/workspace.service.js";
import {
  createFolderSchema,
  renameFileSchema,
  duplicateFileSchema,
  renameFolderScheme,
  duplicateFolderSchema,
} from "../schemas/workspace.schemas.js";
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

export async function handleCreateFolder(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const nameResult = createFolderSchema.safeParse(req.body);

  if (!nameResult.success) {
    throw new AppError("invalid folder name", 400);
  }

  const folderResult = await createFolder(
    result.accountId,
    nameResult.data.name,
  );

  return res.status(201).json(folderResult);
}

export async function handleLoadFolders(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const foldersResult = await loadFolders(result.accountId);

  return res.status(200).json(foldersResult);
}

export async function handleDuplicateFile(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const fileIdResult = duplicateFileSchema.safeParse(req.body);

  if (!fileIdResult.success) {
    throw new AppError("invalid or no file id", 400);
  }

  const duplicateResult = await duplicateDesignFile(
    result.accountId,
    fileIdResult.data.fileId,
  );

  return res.status(201).json(duplicateResult);
}

export async function handleRenameFolder(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const folderResult = renameFolderScheme.safeParse(req.body);

  if (!folderResult.success) {
    throw new AppError("invalid data", 400);
  }

  const renameResult = await renameFolder(
    result.accountId,
    folderResult.data.name,
    folderResult.data.folderId,
  );

  return res.status(200).json(renameResult);
}

export async function handleDuplicateFolder(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const folderIdResult = duplicateFolderSchema.safeParse(req.body);

  if (!folderIdResult.success) {
    throw new AppError("invalid or no folder id", 400);
  }

  const duplicateResult = await duplicateFolder(
    result.accountId,
    folderIdResult.data.folderId,
  );

  return res.status(201).json(duplicateResult);
}
