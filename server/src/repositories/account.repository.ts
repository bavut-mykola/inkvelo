import { pool } from "../config/db.js";
import { AppError } from "../utils/AppError.js";

export async function findAccountByEmail(email: string) {
  // searching for account
  const accountResult = await pool.query(
    `
        SELECT * FROM accounts
        WHERE email = $1
      `,
    [email],
  );

  if (accountResult.rows.length === 0) {
    return null;
  }

  return accountResult.rows[0];
}

export async function createAccount(
  email: string,
  passwordHash: string | null,
  googleId: string | null,
) {
  // creating an account
  const accountResult = await pool.query(
    `
        INSERT INTO accounts (email, password_hash, google_id)
        VALUES ($1, $2, $3)
        RETURNING id, email, created_at
    `,
    [email, passwordHash, googleId],
  );

  return accountResult.rows[0];
}

export async function findAccountById(accountId: string) {
  // searching for account
  const accountResult = await pool.query(
    `
        SELECT id, email, name, role, created_at
        FROM accounts
        WHERE id = $1
      `,
    [accountId],
  );

  if (accountResult.rows.length === 0) {
    return null;
  }

  return accountResult.rows[0];
}

export async function findAccountByGoogleId(google_id: string) {
  // searching for account
  const accountResult = await pool.query(
    `
      SELECT id, email, name, role, created_at 
      FROM accounts
      WHERE google_id = $1
    `,
    [google_id],
  );

  if (accountResult.rows.length === 0) {
    return null;
  }

  return accountResult.rows[0];
}

export async function saveGoogleId(accountId: string, googleId: string) {
  // setting Google ID for account if there's no one
  const result = await pool.query(
    `
      UPDATE accounts
      SET google_id = $1
      WHERE id = $2
      AND google_id IS NULL
    `,
    [googleId, accountId],
  );

  if (result.rowCount === 0) {
    throw new AppError("Could not link your Google account.", 409);
  }
}
