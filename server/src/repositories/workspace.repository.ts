import { Client, type PoolClient } from "pg";
import { pool } from "../config/db.js";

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

export async function findFileByName(accountId: string, name: string) {
  const result = await pool.query(
    `
      SELECT * FROM files
      WHERE account_id = $1
      AND LOWER(TRIM(name)) = LOWER(TRIM($2))
      AND deleted_at IS NULL
    `,
    [accountId, name],
  );

  return result.rows[0];
}

export async function getFileById(accountId: string, id: string) {
  const result = await pool.query(
    `
      SELECT * FROM files
      WHERE account_id = $1
      AND id = $2
      AND deleted_at IS NULL
    `,
    [accountId, id],
  );

  return result.rows[0];
}

export async function duplicateFile(
  accountId: string,
  folderId: string | null,
  name: string,
  document: Record<string, unknown>,
) {
  const result = await pool.query(
    `
      INSERT INTO files (account_id, folder_id, name, document)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `,
    [accountId, folderId, name, document],
  );

  return result.rows[0];
}

export async function addFolder(
  accountId: string,
  name: string,
  client?: PoolClient,
) {
  const result = await (client ?? pool).query(
    `
      INSERT INTO folders (account_id, name)
      VALUES ($1, $2)
      RETURNING *
    `,
    [accountId, name],
  );

  return result.rows[0];
}

export async function findFolderByName(accountId: string, name: string) {
  const result = await pool.query(
    `
      SELECT * FROM folders
      WHERE account_id = $1
      AND LOWER(TRIM(name)) = LOWER(TRIM($2))
      AND deleted_at IS NULL
    `,
    [accountId, name],
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0];
}

export async function getFolders(accountId: string) {
  const result = await pool.query(
    `
      SELECT * FROM folders
      WHERE account_id = $1
      AND deleted_at IS NULL
    `,
    [accountId],
  );

  return result.rows;
}

export async function renameFolderItem(
  accountId: string,
  name: string,
  folderId: string,
) {
  const result = await pool.query(
    `
      UPDATE folders
      SET name = $1, updated_at = NOW()
      WHERE id = $2
      AND account_id = $3
      AND deleted_at IS NULL
      RETURNING *
    `,
    [name, folderId, accountId],
  );

  if (result.rowCount === 0) {
    return null;
  }

  return result.rows;
}

export async function getFolderById(accountId: string, folderId: string) {
  const result = await pool.query(
    `
      SELECT * FROM folders
      WHERE id = $1
      AND account_id = $2
      AND deleted_at IS NULL
    `,
    [folderId, accountId],
  );

  return result.rows[0];
}

export async function duplicateFolderItem(
  accountId: string,
  folderId: string,
  newFolderId: string,
  client: PoolClient,
) {
  // copying all active files from the original folder to the  new one
  const result = await client.query(
    `
      INSERT INTO files (account_id, folder_id, name, document)
      SELECT account_id, $1, name, document
      FROM files
      WHERE folder_id = $2
      AND account_id = $3
      AND deleted_at IS NULL
      RETURNING *
    `,
    [newFolderId, folderId, accountId],
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows;
}
