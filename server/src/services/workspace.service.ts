import { pool } from "../config/db.js";
import {
  addFile,
  addFolder,
  findFolderByName,
  getFileById,
  getFileNames,
  getFiles,
  getFolders,
  renameFile,
  findFileByName,
  duplicateFile,
  renameFolderItem,
  getFolderById,
  duplicateFolderItem,
} from "../repositories/workspace.repository.js";
import { AppError } from "../utils/AppError.js";

export async function createFile(accountId: string) {
  const names = await getFileNames(accountId);

  let number = 1;

  // searching for the first free number for a new file
  while (names.includes(`Untitled ${number}`)) {
    number++;
  }

  const name = "Untitled " + number;

  const result = await addFile(accountId, name);

  return result;
}

export async function getUserFiles(accountId: string) {
  const result = await getFiles(accountId);

  return result;
}

export async function renameUserFile(
  accountId: string,
  name: string,
  fileId: string,
) {
  const nameResult = await findFileByName(accountId, name);

  if (nameResult && nameResult.id !== fileId) {
    throw new AppError("file with this name already exists", 409);
  }

  const result = await renameFile(accountId, name, fileId);

  if (result === null) {
    throw new AppError("File not found", 404);
  }

  return result;
}

export async function createFolder(accountId: string, name: string) {
  const nameResult = await findFolderByName(accountId, name);

  if (nameResult !== null) {
    throw new AppError("folder with this name already exists", 409);
  }

  const result = await addFolder(accountId, name);

  return result;
}

export async function loadFolders(accountId: string) {
  const result = await getFolders(accountId);

  return result;
}

export async function duplicateDesignFile(accountId: string, id: string) {
  const originalFile = await getFileById(accountId, id);

  if (!originalFile) {
    throw new AppError("file not found", 400);
  }

  let duplicateNumber = 1;

  // removing the previous duplicate number from the name
  const baseName = originalFile.name.replace(/ \(\d+\)$/, "");
  let newName = baseName + ` (${duplicateNumber})`;

  // generating unique duplicate name
  while (await findFileByName(accountId, newName)) {
    duplicateNumber++;
    newName = baseName + ` (${duplicateNumber})`;
  }

  const duplicate = await duplicateFile(
    accountId,
    originalFile.folder_id,
    newName,
    originalFile.document,
  );

  return duplicate;
}

export async function renameFolder(
  accountId: string,
  name: string,
  folderId: string,
) {
  const result = await renameFolderItem(accountId, name, folderId);

  if (result === null) {
    throw new AppError("failed to rename folder", 401);
  }

  return result;
}

export async function duplicateFolder(accountId: string, folderId: string) {
  const originalFolder = await getFolderById(accountId, folderId);

  if (!originalFolder) {
    throw new AppError("folder not found", 400);
  }

  let duplicateNumber = 1;

  // removing the previous duplicate number from the name
  const baseName = originalFolder.name.replace(/ \(\d+\)$/, "");
  let newName = baseName + ` (${duplicateNumber})`;

  // generating unique duplicate name
  while (await findFolderByName(accountId, newName)) {
    duplicateNumber++;
    newName = baseName + ` (${duplicateNumber})`;
  }

  let client;
  try {
    client = await pool.connect();

    await client.query(`BEGIN`);

    const newFolder = await addFolder(accountId, newName, client);

    await duplicateFolderItem(
      accountId,
      originalFolder.id,
      newFolder.id,
      client,
    );

    await client.query(`COMMIT`);

    return newFolder;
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
