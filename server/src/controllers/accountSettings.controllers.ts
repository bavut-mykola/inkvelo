import type { Request, Response } from "express";
import { AppError } from "../utils/AppError.js";

import { changeName } from "../repositories/accountSettings.repository.js";
import { userNameSchemas } from "../schemas/auth.schema.js";
import { startReauthChallenge } from "../services/reauth.service.js";

export async function handleNameChange(req: Request, res: Response) {
  // getting account id and validating it
  const accountId = req.accountId;

  if (!accountId) {
    throw new AppError("user is unauthorized", 401);
  }

  // getting and validating new user name
  const userName = userNameSchemas.safeParse(req.body);

  if (!userName.success) {
    throw new AppError("invalid user name", 400);
  }

  await changeName(accountId, userName.data.name);

  return res.status(204).end();
}

export async function handleStartReauthChallenge(req: Request, res: Response) {
  const { accountId, sessionId } = req;

  if (!accountId || !sessionId) {
    throw new AppError("Unauthorized", 401);
  }

  const result = await startReauthChallenge(
    accountId,
    sessionId,
    "change_email",
  );

  return res.status(201).json({ nonce: result });
}
