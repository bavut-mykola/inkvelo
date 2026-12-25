import { addFile } from "../repositories/files.repository.js";

export async function createFile(accountId: string) {
  const result = await addFile(accountId);

  return result;
}
