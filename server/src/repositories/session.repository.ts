import { pool } from "../config/db.js";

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
