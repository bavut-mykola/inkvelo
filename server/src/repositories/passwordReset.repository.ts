import z from "zod";
import { pool } from "../config/db.js";
import { zipFiles } from "node:zlib";
import type { PoolClient } from "pg";
import { AppError } from "../utils/AppError.js";

export async function createPasswordResetToken(
  accountId: string,
  tokenHash: string,
  expiresAt: Date,
) {
  await pool.query(
    `
        INSERT INTO password_reset_tokens (account_id, token_hash, expires_at)
        VALUES ($1, $2, $3)
    `,
    [accountId, tokenHash, expiresAt],
  );
}

export async function findPasswordResetTokenByHash(tokenHash: string) {
  // finding token hash from database
  const tokenResult = await pool.query(
    `
      SELECT * FROM password_reset_tokens
      WHERE token_hash = $1
    `,
    [tokenHash],
  );

  if (tokenResult.rows.length === 0) {
    return null;
  }

  return tokenResult.rows[0];
}

export async function changePassword(
  accountId: string,
  passwordHash: string,
  client: PoolClient,
) {
  // changing password
  await client.query(
    `
      UPDATE accounts
      SET password_hash = $1
      WHERE accounts.id = $2
    `,
    [passwordHash, accountId],
  );
}

export async function setUsedAt(id: string, client: PoolClient) {
  const result = await client.query(
    `
      UPDATE password_reset_tokens AS p
      SET used_at = NOW()
      WHERE p.id = $1
      AND p.used_at IS NULL
      AND p.expires_at > NOW()
    `,
    [id],
  );

  if (result.rowCount === 0) {
    throw new AppError("Invalid or expired reset link", 400);
  }
}
