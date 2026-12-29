import { pool } from "../config/db.js";

export async function moveToTrash(accountId: string, fileId: string) {
  const result = await pool.query(
    `
        UPDATE files
        SET deleted_at = NOW()
        WHERE account_id = $1
        AND id = $2
        AND deleted_at IS NULL
    `,
    [accountId, fileId],
  );

  return result.rowCount;
}

export async function getTrashFiles(accountId: string) {
  const result = await pool.query(
    `
      SELECT * FROM files
      WHERE account_id = $1
      AND deleted_at IS NOT NULL
    `,
    [accountId],
  );

  return result.rows;
}

export async function restoreFileItem(accountId: string, fileId: string) {
  const result = await pool.query(
    `
      UPDATE files
      SET deleted_at = NULL
      WHERE account_id = $1
      AND id = $2
      AND deleted_at IS NOT NULL
    `,
    [accountId, fileId],
  );

  return result.rowCount;
}

export async function deleteFileItem(accountId: string, fileId: string) {
  const result = await pool.query(
    `
      DELETE FROM files
      WHERE account_id = $1
      AND id = $2
      AND deleted_at IS NOT NULL
    `,
    [accountId, fileId],
  );

  return result.rowCount;
}

export async function clearTrash(accountId: string) {
  await pool.query(
    `
      DELETE FROM files
      WHERE account_id = $1
      AND deleted_at IS NOT NULL
    `,
    [accountId],
  );
}

export async function deleteExpiredTrashFiles() {
  await pool.query(
    `
      DELETE FROM files
      WHERE deleted_at IS NOT NULL
      AND NOW() - deleted_at >= INTERVAL '30 days'
    `,
  );
}
