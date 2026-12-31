import type { PoolClient } from "pg";
import { pool } from "../config/db.js";
import {
  clearTrash,
  deleteExpiredTrashFiles,
  deleteFileItem,
  deleteFolderItem,
  getTrashFiles,
  getTrashFolders,
  moveFolderToTrash,
  moveToTrash,
  restoreAll,
  restoreFileItem,
  restoreFolderItem,
} from "../repositories/trash.repository.js";
import { AppError } from "../utils/AppError.js";

export async function removeFile(accountId: string, fileId: string) {
  const result = await moveToTrash(accountId, fileId);

  if (result === 0) {
    throw new AppError("file not found", 404);
  }
}

export async function getRemovedFiles(accountId: string) {
  const result = await getTrashFiles(accountId);

  return result;
}

export async function restoreFile(accountId: string, fileId: string) {
  const result = await restoreFileItem(accountId, fileId);

  if (result === 0) {
    throw new AppError("file not found", 404);
  }
}

export async function deleteFile(accountId: string, fileId: string) {
  const result = await deleteFileItem(accountId, fileId);

  if (result === 0) {
    throw new AppError("file not found", 404);
  }
}

export async function emptyTrash(accountId: string) {
  let client;
  try {
    client = await pool.connect();

    await client.query(`BEGIN`);

    await clearTrash(accountId, client);

    await client.query(`COMMIT`);
  } catch (error) {
    if (client) {
      await client.query(`ROLLBACK`);
    }

    throw error;
  } finally {
    if (client) {
      client.release();
    }
  }
}

async function trashFolderTransaction(
  accountId: string,
  folderId: string,
  action: (
    accountId: string,
    folderId: string,
    client: PoolClient,
  ) => Promise<number | null>,
) {
  let client;
  try {
    client = await pool.connect();
    await client.query(`BEGIN`);

    const result = await action(accountId, folderId, client);

    if (result === 0) {
      throw new AppError("folder not found", 404);
    }

    await client.query(`COMMIT`);
  } catch (error) {
    if (client) {
      await client.query(`ROLLBACK`);
    }

    throw error;
  } finally {
    if (client) {
      client.release();
    }
  }
}

// preventing partial folder move to trash
export async function removeFolder(accountId: string, folderId: string) {
  await trashFolderTransaction(accountId, folderId, moveFolderToTrash);
}

export async function getRemovedFolders(accountId: string) {
  const result = await getTrashFolders(accountId);

  return result;
}

export async function restoreFolder(accountId: string, folderId: string) {
  await trashFolderTransaction(accountId, folderId, restoreFolderItem);
}

export async function deleteFolder(accountId: string, folderId: string) {
  await trashFolderTransaction(accountId, folderId, deleteFolderItem);
}

export async function cleanupExpiredTrash() {
  let client;

  try {
    client = await pool.connect();

    await client.query(`BEGIN`);

    await deleteExpiredTrashFiles(client);

    await client.query(`COMMIT`);
  } catch (error) {
    if (client) {
      await client.query(`ROLLBACK`);
    }

    throw error;
  } finally {
    if (client) {
      client.release();
    }
  }
}

export async function restoreAllTrash(accountId: string) {
  let client;

  try {
    client = await pool.connect();

    await client.query(`BEGIN`);

    await restoreAll(accountId, client);

    await client.query(`COMMIT`);
  } catch (error) {
    if (client) {
      await client.query(`ROLLBACK`);
    }

    throw error;
  } finally {
    if (client) {
      client.release();
    }
  }
}
