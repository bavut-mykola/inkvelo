import type { Request, Response } from "express";
import { AppError } from "../utils/AppError.js";

import { changeName } from "../repositories/accountSettings.repository.js";
import {
  userNameSchemas,
  changeEmailSchema,
  googleTokenSchema,
  deleteAccountSchema,
  reauthChallengeSchema,
  unlinkGoogleSchema,
  changePasswordSchema,
} from "../schemas/auth.schema.js";
import { startReauthChallenge } from "../services/reauth.service.js";
import {
  confirmEmailChange,
  requestEmailChange,
} from "../services/emailChange.service.js";
import { removeAccount } from "../services/deleteAccount.service.js";
import { unlinkGoogleAccount } from "../services/googleAuth.service.js";
import { changePassword } from "../services/changePassword.service.js";
import { uploadAvatar } from "../services/avatar.service.js";

// getting account and session IDs, validating and returning them
export function validateAccountAndSessionId(req: Request) {
  const accountId = req.accountId;
  const sessionId = req.sessionId;

  if (!accountId || !sessionId) {
    throw new AppError("no account or session id", 401);
  }

  return {
    accountId: accountId,
    sessionId: sessionId,
  };
}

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

  // getting and validating purpose
  const bodyData = reauthChallengeSchema.safeParse(req.body);

  if (!bodyData.success) {
    throw new AppError("invalid data", 400);
  }

  const result = await startReauthChallenge(
    accountId,
    sessionId,
    bodyData.data.purpose,
  );

  return res.status(201).json({ nonce: result });
}

export async function handleRequestEmailChange(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const bodyData = changeEmailSchema.safeParse(req.body);

  if (!bodyData.success) {
    throw new AppError("invalid data", 400);
  }

  await requestEmailChange(
    result.accountId,
    bodyData.data.newEmail,
    bodyData.data.password,
    bodyData.data.googleToken,
    result.sessionId,
  );

  return res.status(204).end();
}

export async function handleConfirmEmailChange(req: Request, res: Response) {
  const dataResult = googleTokenSchema.safeParse(req.body);

  if (!dataResult.success) {
    throw new AppError("invalid data", 400);
  }

  await confirmEmailChange(dataResult.data.token);

  return res.status(204).end();
}

export async function handleRemoveAccount(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  // getting and validating request data
  const bodyData = deleteAccountSchema.safeParse(req.body);

  if (!bodyData.success) {
    throw new AppError("invalid data", 400);
  }

  await removeAccount(
    result.accountId,
    bodyData.data.password,
    bodyData.data.GoogleToken,
    result.sessionId,
  );

  res.clearCookie("session_token");

  return res.status(204).end();
}

export async function handleUnlinkGoogleAccount(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  // getting and validating password
  const bodyData = unlinkGoogleSchema.safeParse(req.body);

  if (!bodyData.success) {
    throw new AppError("password is invalid or there's no password", 400);
  }

  await unlinkGoogleAccount(
    result.accountId,
    bodyData.data.password,
    result.sessionId,
  );

  return res.status(204).end();
}

export async function handleChangePassword(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  const pRes = changePasswordSchema.safeParse(req.body);

  if (!pRes.success) {
    throw new AppError("password is invalid or there's no password", 400);
  }

  await changePassword(
    result.accountId,
    pRes.data.currentPassword,
    pRes.data.newPassword,
    result.sessionId,
  );

  res.clearCookie("session_token");

  return res.status(204).end();
}

export async function handleUploadAvatar(req: Request, res: Response) {
  const result = validateAccountAndSessionId(req);

  if (!req.file) {
    throw new AppError("Avatar file is required", 400);
  }

  const urlResult = await uploadAvatar(result.accountId, req.file.buffer);

  return res.status(201).json(urlResult);
}
