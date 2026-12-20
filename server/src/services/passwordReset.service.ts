import { pool } from "../config/db.js";

import bcrypt from "bcrypt";

import { generateToken, hashToken } from "../utils/token.js";
import {
  createPasswordResetToken,
  changePassword,
  setUsedAt,
} from "../repositories/passwordReset.repository.js";
import { findAccountByEmail } from "../repositories/account.repository.js";
import { sendPasswordResetEmail } from "./email.service.js";
import { AppError } from "../utils/AppError.js";
import { clearAllSessions } from "../repositories/session.repository.js";

export async function requestPasswordReset(email: string) {
  const account = await findAccountByEmail(email);

  // checking if account was found
  if (!account) {
    return;
  }

  // generating token and hashing it
  const token = generateToken();
  const tokenHash = hashToken(token);

  // setting token validity period
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

  // saving token hash in database
  await createPasswordResetToken(account.id, tokenHash, expiresAt);

  await sendPasswordResetEmail(email, token);
}

export async function resetPassword(token: string, newPassword: string) {
  const tokenHash = hashToken(token);
  const result = await pool.query(
    `
      SELECT * FROM password_reset_tokens AS p
      WHERE p.token_hash = $1
    `,
    [tokenHash],
  );

  // getting item from result
  const item = result.rows[0];

  if (!item) {
    throw new AppError("Invalid or expired reset link", 400);
  }

  if (item.used_at !== null || item.expires_at <= Date.now()) {
    throw new AppError("Invalid or expired reset link", 400);
  }

  // hashing password
  const passwordHash = await bcrypt.hash(newPassword, 12);

  const client = await pool.connect();
  try {
    await client.query(`BEGIN`);

    // setting used_at and changing password
    await setUsedAt(item.id, client);
    await changePassword(item.account_id, passwordHash, client);

    await clearAllSessions(item.account_id, client);

    await client.query(`COMMIT`);
  } catch (error) {
    await client.query(`ROLLBACK`);

    throw error;
  } finally {
    client.release();
  }
}
