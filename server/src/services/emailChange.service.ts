import { DatabaseError } from "pg";

import { verifyUser } from "./reauth.service.js";
import {
  findAccountById,
  lockAccountById,
} from "../repositories/account.repository.js";
import {
  invalidateEmailChangeTokens,
  createEmailChangeToken,
  findEmailChangeTokenHash,
  changeEmail,
  markEmailChangeTokenAsUsed,
} from "../repositories/changeEmail.repository.js";
import { clearAllSessions } from "../repositories/session.repository.js";
import {
  sendEmailChangeConfirmation,
  sendEmailChangeNotification,
} from "./email.service.js";
import { findAccountByEmail } from "../repositories/account.repository.js";
import { generateToken, hashToken } from "../utils/token.js";
import { AppError } from "../utils/AppError.js";
import { pool } from "../config/db.js";

export async function requestEmailChange(
  accountId: string,
  newEmail: string,
  password: string | undefined,
  googleToken: string | undefined,
  sessionId: string,
) {
  await verifyUser(accountId, password, googleToken, sessionId, "change_email");

  const accountResult = await findAccountById(accountId);

  if (accountResult === null) {
    throw new AppError("account not found", 401);
  }

  // comparing previous email with new email
  if (accountResult.email === newEmail) {
    throw new AppError("email is already used", 400);
  }

  // checking if new email does not exist
  const emailResult = await findAccountByEmail(newEmail);

  if (emailResult !== null) {
    throw new AppError("account with this email already exists", 409);
  }

  const token = generateToken();
  const tokenHash = hashToken(token);

  const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

  const client = await pool.connect();

  try {
    await client.query(`BEGIN`);

    // locking account while doing transaction
    const currentEmail = await lockAccountById(accountId, client);

    if (currentEmail === newEmail) {
      throw new AppError("invalid data", 400);
    }

    // invalidate email change tokens
    await invalidateEmailChangeTokens(accountId, client);

    // creating new email change token
    await createEmailChangeToken(
      accountId,
      newEmail,
      tokenHash,
      expiresAt,
      client,
    );

    await client.query(`COMMIT`);
  } catch (error) {
    await client.query(`ROLLBACK`);

    if (
      error instanceof DatabaseError &&
      error.code === "23505" &&
      error.constraint === "accounts_email_key"
    ) {
      throw new AppError("Account with this email already exists", 409);
    }

    throw error;
  } finally {
    client.release();
  }

  await sendEmailChangeConfirmation(newEmail, token);
}

export async function confirmEmailChange(token: string) {
  const client = await pool.connect();

  let oldEmail: string;
  try {
    await client.query(`BEGIN`);
    // hashing token and searching it in table
    const result = await findEmailChangeTokenHash(hashToken(token), client);

    if (result === null) {
      throw new AppError("invalid data", 401);
    }

    const emailResult = await findAccountByEmail(result.new_email);

    if (emailResult !== null) {
      throw new AppError("account with this email already exists", 409);
    }

    oldEmail = await lockAccountById(result.account_id, client);

    // rechecking token validation after locking
    const verifiedToken = await findEmailChangeTokenHash(
      hashToken(token),
      client,
    );

    if (verifiedToken === null) {
      throw new AppError("Invalid or expired token", 401);
    }

    // changing email
    await changeEmail(result.account_id, result.new_email, client);

    // marking that token are used
    await markEmailChangeTokenAsUsed(hashToken(token), client);

    // clearing all session
    await clearAllSessions(result.account_id, client);

    await client.query(`COMMIT`);
  } catch (error) {
    await client.query(`ROLLBACK`);

    throw error;
  } finally {
    client.release();
  }

  try {
    await sendEmailChangeNotification(oldEmail);
  } catch (error) {
    console.error(error);
  }
}
