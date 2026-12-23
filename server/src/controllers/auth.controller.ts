import type { Request, Response } from "express";

import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  newPasswordSchema,
  googleTokenSchema,
  linkGoogleSchema,
} from "../schemas/auth.schema.js";

import { loginAccount, registerAccount } from "../services/auth.service.js";
import { startSession, removeSession } from "../services/session.service.js";
import { AppError } from "../utils/AppError.js";
import {
  createAccount,
  findAccountById,
} from "../repositories/account.repository.js";
import {
  requestPasswordReset,
  resetPassword,
} from "../services/passwordReset.service.js";
import {
  loginWithGoogle,
  linkGoogleAccount,
  registerWithGoogle,
} from "../services/googleAuth.service.js";

async function createSession(accountId: string, req: Request, res: Response) {
  // starting session
  const session = await startSession(accountId, req.get("User-Agent") ?? null);

  res.cookie("session_token", session.token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    expires: session.expiresAt,
    path: "/",
  });
}

export async function register(req: Request, res: Response) {
  const result = registerSchema.safeParse(req.body);

  // checking if data is correct
  if (!result.success) {
    // simplifying validation errors into a simpler format for frontend
    const errors = result.error.issues.map((issue) => {
      return {
        field: issue.path[0],
        message: issue.message,
      };
    });
    return res.status(400).json(errors);
  }

  const { email, password } = result.data;

  // creating account
  const account = await registerAccount(email, password);

  await createSession(account.id, req, res);

  return res.status(201).json(account);
}

export async function login(req: Request, res: Response) {
  const result = loginSchema.safeParse(req.body);

  if (!result.success) {
    // simplifying validation errors into a simpler format for frontend
    const errors = result.error.issues.map((issue) => {
      return {
        field: issue.path[0],
        message: issue.message,
      };
    });
    return res.status(400).json(errors);
  }

  const { email, password } = result.data;

  // logging in to the account
  const account = await loginAccount(email, password);

  await createSession(account.id, req, res);

  return res.status(200).json(account);
}

export async function getMe(req: Request, res: Response) {
  // getting account id from request
  const id = req.accountId;

  if (!id) {
    throw new AppError("Unauthorized", 401);
  }

  // finding an account
  const account = await findAccountById(id);

  if (!account) {
    throw new AppError("Unauthorized", 401);
  }

  return res.status(200).json(account);
}

export async function doLogOut(req: Request, res: Response) {
  // getting token from cookie
  const sessionToken = req.cookies.session_token;

  if (sessionToken && typeof sessionToken === "string") {
    await removeSession(sessionToken);
  }

  // clearing cookie
  res.clearCookie("session_token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: "/",
  });

  return res.status(204).end();
}

export async function forgotPassword(req: Request, res: Response) {
  // getting email and validating it
  const emailresult = forgotPasswordSchema.safeParse(req.body);

  if (!emailresult.success) {
    return res.status(400).json({ message: "Invalid email address" });
  }

  // requesting password reset
  await requestPasswordReset(emailresult.data.email);

  return res.status(200).json({
    message:
      "If an account with this email exists, a password reset link will be sent.",
  });
}

export async function handleResetPassword(req: Request, res: Response) {
  const dataResult = newPasswordSchema.safeParse(req.body);

  if (!dataResult.success) {
    return res.status(400).json({ message: "Invalid data" });
  }

  // getting validated data from request
  const token = dataResult.data.token;
  const password = dataResult.data.password;

  await resetPassword(token, password);

  return res.status(204).end();
}

export async function handleLoginWithGoogle(req: Request, res: Response) {
  // getting and validating google token
  const dataResult = googleTokenSchema.safeParse(req.body);

  if (!dataResult.success) {
    return res.status(400).json({ message: "invalid google data" });
  }

  // login into account
  const account = await loginWithGoogle(dataResult.data.token);

  await createSession(account.id, req, res);

  res.status(200).json(account);
}

export async function handleLinkGoogleAccount(req: Request, res: Response) {
  const accountId = req.accountId;
  const sessionId = req.sessionId;

  if (!accountId || !sessionId) {
    throw new AppError("no account", 401);
  }

  // getting and validating google token and password
  const dataResult = linkGoogleSchema.safeParse(req.body);

  if (!dataResult.success) {
    return res.status(400).json({ message: "invalid google data" });
  }

  await linkGoogleAccount(
    accountId,
    dataResult.data.token,
    dataResult.data.password,
    sessionId,
  );

  return res.status(204).end();
}

export async function signUpWithGoogle(req: Request, res: Response) {
  // getting and validating google token
  const dataResult = googleTokenSchema.safeParse(req.body);

  if (!dataResult.success) {
    return res.status(400).json({ message: "invalid google data" });
  }

  const account = await registerWithGoogle(dataResult.data.token);

  await createSession(account.id, req, res);

  return res.status(201).json(account);
}
