import { pool } from "../config/db.js";
import { AppError } from "../utils/AppError.js";

export async function getFileNames(accountId: string) {
  const result = await pool.query(
    `
      SELECT name FROM files
      WHERE account_id = $1
      AND deleted_at IS NULL
    `,
    [accountId],
  );

  const nameResult = result.rows.map((n) => n.name);

  return nameResult;
}

// creating new file in database
export async function addFile(accountId: string, name: string) {
  const result = await pool.query(
    `
        INSERT INTO files (account_id, name)
        VALUES ($1, $2)
        RETURNING *
    `,
    [accountId, name],
  );

  return result.rows[0];
}

// getting all user's files
export async function getFiles(accountId: string) {
  const result = await pool.query(
    `
      SELECT * FROM files
      WHERE deleted_at IS NULL
      AND account_id = $1
    `,
    [accountId],
  );

  return result.rows;
}

export async function renameFile(
  accountId: string,
  name: string,
  fileId: string,
) {
  const result = await pool.query(
    `
      UPDATE files
      SET name = $1, updated_at = NOW()
      WHERE account_id = $2
      AND id = $3
      AND deleted_at IS NULL
      RETURNING *
    `,
    [name, accountId, fileId],
  );

  if (result.rowCount === 0) {
    return null;
  }

  return result.rows;
}
