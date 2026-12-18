import { pool } from "../config/db.js";

export async function findAccountByEmail(email: string) {
  // searching for account
  const accountResult = await pool.query(
    `
        SELECT * FROM accounts
        WHERE email = $1
      `,
    [email],
  );

  // checking if account was found
  if (accountResult.rows.length === 0) {
    return null;
  }

  return accountResult.rows[0];
}

export async function createAccount(email: string, passwordHash: string) {
  // creating an account
  const accountResult = await pool.query(
    `
        INSERT INTO accounts (email, password_hash)
        VALUES ($1, $2)
        RETURNING id, email, created_at
    `,
    [email, passwordHash],
  );

  return accountResult.rows[0];
}

export async function findAccountById(accountId: string) {
  const accountResult = await pool.query(
    `
        SELECT id, email, name, role, created_at
        FROM accounts
        WHERE id = $1
      `,
    [accountId],
  );

  // checking if account was found
  if (accountResult.rows.length === 0) {
    return null;
  }

  return accountResult.rows[0];
}
