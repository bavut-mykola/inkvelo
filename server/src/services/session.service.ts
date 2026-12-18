import { generateToken, hashToken } from "../utils/token.js";
import { createSession } from "../repositories/session.repository.js";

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
