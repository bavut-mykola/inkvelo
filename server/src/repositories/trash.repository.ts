import type { PoolClient } from "pg";
import { pool } from "../config/db.js";

// setting deleted_at for file so now it's in trash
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
      SET deleted_at = NULL,
        folder_id = CASE
          WHEN EXISTS (
            SELECT 1 FROM folders
            WHERE account_id = $1
            AND folders.id = files.folder_id
            AND deleted_at IS NOT NULL
          ) THEN NULL
          ELSE files.folder_id
        END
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

export async function clearTrash(accountId: string, client: PoolClient) {
  await client.query(
    `
      DELETE FROM files
      WHERE account_id = $1
      AND deleted_at IS NOT NULL
    `,
    [accountId],
  );

  await client.query(
    `
      DELETE FROM folders
      WHERE account_id = $1
      AND deleted_at IS NOT NULL
    `,
    [accountId],
  );
}

// permanently deleting files and folders from trash after 30 days
export async function deleteExpiredTrashFiles(client: PoolClient) {
  await client.query(
    `
      DELETE FROM files
      WHERE deleted_at IS NOT NULL
      AND NOW() - deleted_at >= INTERVAL '30 days'
    `,
  );

  await client.query(
    `
      DELETE FROM folders
      WHERE deleted_at IS NOT NULL
      AND NOW() - deleted_at >= INTERVAL '30 days'
    `,
  );
}

export async function moveFolderToTrash(
  accountId: string,
  folderId: string,
  client: PoolClient,
) {
  const folderResult = await client.query(
    `
      UPDATE folders
      SET deleted_at = NOW()
      WHERE account_id = $1
      AND id = $2
      AND deleted_at IS NULL
    `,
    [accountId, folderId],
  );

  if (folderResult.rowCount === 0) return 0;

  await client.query(
    `
      UPDATE files
      SET deleted_at = NOW()
      WHERE account_id = $1
      AND folder_id = $2
      AND deleted_at IS NULL
    `,
    [accountId, folderId],
  );

  return folderResult.rowCount;
}

export async function getTrashFolders(accountId: string) {
  const result = await pool.query(
    `
      SELECT * FROM folders
      WHERE account_id = $1
      AND deleted_at IS NOT NULL
    `,
    [accountId],
  );

  return result.rows;
}

async function getDeletedFolderDate(
  accountId: string,
  folderId: string,
  client: PoolClient,
) {
  const deletedDateResult = await client.query(
    `
      SELECT deleted_at::text FROM folders
      WHERE account_id = $1
      AND id = $2
      AND deleted_at IS NOT NULL
    `,
    [accountId, folderId],
  );

  if (deletedDateResult.rows.length === 0) {
    return null;
  }

  return deletedDateResult.rows[0].deleted_at;
}

export async function restoreFolderItem(
  accountId: string,
  folderId: string,
  client: PoolClient,
) {
  const deletedDate = await getDeletedFolderDate(accountId, folderId, client);

  if (deletedDate === null) {
    return 0;
  }

  await client.query(
    `
        UPDATE files
        SET deleted_at = NULL
        WHERE deleted_at = $1
        AND account_id = $2
        AND folder_id = $3
        AND deleted_at IS NOT NULL
    `,
    [deletedDate, accountId, folderId],
  );

  const restoredFolder = await client.query(
    `
      UPDATE folders
      SET deleted_at = NULL
      WHERE account_id = $1
      AND id = $2
      AND deleted_at IS NOT NULL
    `,
    [accountId, folderId],
  );

  return restoredFolder.rowCount;
}

export async function deleteFolderItem(
  accountId: string,
  folderId: string,
  client: PoolClient,
) {
  const deletedDate = await getDeletedFolderDate(accountId, folderId, client);

  if (deletedDate === null) {
    return 0;
  }

  await client.query(
    `
      DELETE FROM files
      WHERE folder_id = $1
      AND account_id = $2
      AND deleted_at = $3
    `,
    [folderId, accountId, deletedDate],
  );

  await client.query(
    `
      UPDATE files
      SET folder_id = NULL
      WHERE account_id = $1
      AND folder_id = $2
    `,
    [accountId, folderId],
  );

  const deletedFolder = await client.query(
    `
      DELETE FROM folders
      WHERE account_id = $1
      AND id = $2
      AND deleted_at IS NOT NULL
    `,
    [accountId, folderId],
  );

  return deletedFolder.rowCount;
}

export async function restoreAll(accountId: string, client: PoolClient) {
  await client.query(
    `
      UPDATE files
      SET deleted_at = NULL
      WHERE account_id = $1
      AND deleted_at IS NOT NULL
    `,
    [accountId],
  );

  await client.query(
    `
      UPDATE folders
      SET deleted_at = NULL
      WHERE account_id = $1
      AND deleted_at IS NOT NULL
    `,
    [accountId],
  );
}
