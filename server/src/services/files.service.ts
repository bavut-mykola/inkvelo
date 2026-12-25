import {
  addFile,
  getFileNames,
  getFiles,
} from "../repositories/files.repository.js";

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
