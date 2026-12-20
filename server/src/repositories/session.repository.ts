import type { PoolClient } from "pg";
import { pool } from "../config/db.js";
import { AppError } from "../utils/AppError.js";

export async function createSession(
  accountId: string,
  tokenHash: string,
  expiresAt: Date,
  userAgent: string | null,
) {
  const sessionResult = await pool.query(
    `
        INSERT INTO sessions (account_id, token_hash, expires_at, user_agent)
        VALUES ($1, $2, $3, $4)
        RETURNING id
    `,
    [accountId, tokenHash, expiresAt, userAgent],
  );

  return sessionResult.rows[0].id;
}

export async function findSessionByTokenHash(tokenHash: string) {
  const sessionResult = await pool.query(
    `
      SELECT * FROM sessions
      WHERE token_hash = $1
    `,
    [tokenHash],
  );

  if (sessionResult.rows.length === 0) {
    return null;
  }

  return sessionResult.rows[0];
}

export async function deleteSession(tokenHash: string) {
  // removing session
  await pool.query(
    `
      DELETE FROM sessions
      WHERE token_hash = $1
    `,
    [tokenHash],
  );
}

export async function clearAllSessions(accountId: string, client: PoolClient) {
  await client.query(
    `
      DELETE FROM sessions
      WHERE account_id = $1
    `,
    [accountId],
  );
}
