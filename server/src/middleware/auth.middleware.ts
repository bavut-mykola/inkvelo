import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import { validateSession } from "../services/session.service.js";

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  // gettings token from session
  const token = req.cookies.session_token;

  if (!token || typeof token !== "string") {
    throw new AppError("Unauthorized", 401);
  }

  const session = await validateSession(token);

  // assigning account id to request accountId
  req.accountId = session.accountId;

  // asigning session id to request sessionID
  req.sessionId = session.sessionId;

  next();
}
