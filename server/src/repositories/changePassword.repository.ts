import { pool } from "../config/db.js";

export async function getPasswordHash(accountId: string) {
  const result = await pool.query(
    `
        SELECT password_hash FROM accounts
        WHERE id = $1
    `,
    [accountId],
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0].password_hash;
}
