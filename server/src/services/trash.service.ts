import { pool } from "../config/db.js";
import {
  clearTrash,
  deleteFileItem,
  getTrashFiles,
  getTrashFolders,
  moveFolderToTrash,
  moveToTrash,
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
  await clearTrash(accountId);
}

// preventing partial folder move to trash
export async function removeFolder(accountId: string, folderId: string) {
  let client;

  try {
    client = await pool.connect();

    await client.query(`BEGIN`);

    const result = await moveFolderToTrash(accountId, folderId, client);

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

export async function getRemovedFolders(accountId: string) {
  const result = await getTrashFolders(accountId);

  return result;
}

export async function restoreFolder(accountId: string, folderId: string) {
  let client;
  try {
    client = await pool.connect();

    await client.query(`BEGIN`);

    const result = await restoreFolderItem(accountId, folderId, client);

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
