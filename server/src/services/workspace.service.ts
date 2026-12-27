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
} from "../repositories/workspace.repository.js";
import { AppError } from "../utils/AppError.js";

export async function createFile(accountId: string) {
  const names = await getFileNames(accountId);

  let number = 1;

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
  const baseName = originalFile.name.replace(/ \(\d+\)$/, "");
  let newName = baseName + ` (${duplicateNumber})`;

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
