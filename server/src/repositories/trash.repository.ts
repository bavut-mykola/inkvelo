import { pool } from "../config/db.js";

export async function moveToTrash(accountId: string, fileId: string) {
  const result = await pool.query(
    `
        UPDATE files
        SET deleted_at = NOW()
        WHERE account_id = $1
        AND file_id = $2
        AND deleted_at IS NULL
    `,
    [accountId, fileId],
  );

  return result.rowCount;
}
