import type { Request, Response } from "express";

import { loginAccount, registerAccount } from "../services/auth.service.js";
import { registerSchema } from "../schemas/auth.schema.js";
import { loginSchema } from "../schemas/auth.schema.js";
import { startSession, removeSession } from "../services/session.service.js";
import { AppError } from "../utils/AppError.js";
import { findAccountById } from "../repositories/account.repository.js";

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

  // starting session
  const session = await startSession(account.id, req.get("User-Agent") ?? null);

  res.cookie("session_token", session.token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    expires: session.expiresAt,
    path: "/",
  });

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

  // starting session
  const session = await startSession(account.id, req.get("User-Agent") ?? null);

  res.cookie("session_token", session.token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    expires: session.expiresAt,
    path: "/",
  });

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
