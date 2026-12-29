import {
  clearTrash,
  deleteFileItem,
  getTrashFiles,
  moveToTrash,
  restoreFileItem,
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
