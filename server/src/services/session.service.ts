import { generateToken, hashToken } from "../utils/token.js";
import { createSession } from "../repositories/session.repository.js";
import { findSessionByTokenHash } from "../repositories/session.repository.js";
import { deleteSession } from "../repositories/session.repository.js";
import { AppError } from "../utils/AppError.js";

export async function startSession(
  accountId: string,
  userAgent: string | null,
) {
  const token = generateToken();
  const tokenHash = hashToken(token);

  // making expiration date for token
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  await createSession(accountId, tokenHash, expiresAt, userAgent);

  return {
    token,
    expiresAt,
  };
}

export async function validateSession(token: string) {
  const tokenHash = hashToken(token);

  // find session by tokenHash
  const foundSession = await findSessionByTokenHash(tokenHash);

  if (!foundSession) {
    throw new AppError("Invalid or expired session", 401);
  }

  // checking expiration date
  if (foundSession.expires_at <= new Date()) {
    throw new AppError("Invalid or expired session", 401);
  }

  return {
    accountId: foundSession.account_id,
    sessionId: foundSession.id,
  };
}

export async function removeSession(token: string) {
  const tokenHash = hashToken(token);

  await deleteSession(tokenHash);
}
