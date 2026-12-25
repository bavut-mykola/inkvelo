import { pool } from "../config/db.js";

// creating new file in database
export async function addFile(accountId: string) {
  const result = await pool.query(
    `
        INSERT INTO files (account_id)
        VALUES ($1)
        RETURNING *
    `,
    [accountId],
  );

  return result.rows[0];
}
