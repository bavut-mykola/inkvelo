import type { Request, Response } from "express";
import { validateAccountAndSessionId } from "./accountSettings.controllers.js";
import { createFile, getUserFiles } from "../services/files.service.js";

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
