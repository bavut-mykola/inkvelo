import type { PoolClient } from "pg";
import { pool } from "../config/db.js";
import { AppError } from "../utils/AppError.js";
import { addUncaughtExceptionCaptureCallback } from "node:process";

// deleting all unused tokens for the account
export async function invalidateEmailChangeTokens(
  accountId: string,
  client: PoolClient,
) {
  await client.query(
    `
        DELETE FROM email_change_tokens
        WHERE account_id = $1
        AND used_at IS NULL    
    `,
    [accountId],
  );
}

export async function createEmailChangeToken(
  accountId: string,
  newEmail: string,
  tokenHash: string,
  expiresAt: Date,
  client: PoolClient,
) {
  await client.query(
    `
        INSERT INTO email_change_tokens(account_id, new_email, token_hash, expires_at)
        VALUES ($1, $2, $3, $4)
    `,
    [accountId, newEmail, tokenHash, expiresAt],
  );
}

export async function findEmailChangeTokenHash(
  tokenHash: string,
  client: PoolClient,
) {
  const result = await client.query(
    `
        SELECT token_hash, account_id, new_email
        FROM email_change_tokens
        WHERE token_hash = $1
        AND used_at IS NULL
        AND expires_at > clock_timestamp()
    `,
    [tokenHash],
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0];
}

// changing email for account
export async function changeEmail(
  accountId: string,
  newEmail: string,
  client: PoolClient,
) {
  const result = await client.query(
    `
        UPDATE accounts
        SET email = $1
        WHERE id = $2
    `,
    [newEmail, accountId],
  );

  if (result.rowCount === 0) {
    throw new AppError("failed to change email", 401);
  }
}

// marking token as used
export async function markEmailChangeTokenAsUsed(
  tokenHash: string,
  client: PoolClient,
) {
  const result = await client.query(
    `
        UPDATE email_change_tokens
        SET used_at = NOW()
        WHERE token_hash = $1
        AND used_at IS NULL
    `,
    [tokenHash],
  );

  if (result.rowCount === 0) {
    throw new AppError("Invalid or already used token", 401);
  }
}

export async function createReauthChallenge(
  accountId: string,
  sessionId: string,
  nonceHash: string,
  purpose: string,
  expiresAt: Date,
) {
  await pool.query(
    `
        INSERT INTO reauth_challenges
        (account_id, session_id, nonce_hash, purpose, expires_at)
        VALUES ($1, $2, $3, $4, $5)
    `,
    [accountId, sessionId, nonceHash, purpose, expiresAt],
  );
}

// checking nonce and marking it as used if it wasn't
export async function consumeReauthChallenge(
  accountId: string,
  sessionId: string,
  nonceHash: string,
  purpose: string,
) {
  const result = await pool.query(
    `
        UPDATE reauth_challenges
        SET used_at = NOW()
        WHERE used_at IS NULL
        AND account_id = $1
        AND session_id = $2
        AND nonce_hash = $3
        AND purpose = $4
        AND expires_at > clock_timestamp()
    `,
    [accountId, sessionId, nonceHash, purpose],
  );

  if (result.rowCount === 0) {
    return false;
  } else {
    return true;
  }
}
