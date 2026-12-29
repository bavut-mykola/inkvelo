import { moveToTrash } from "../repositories/trash.repository.js";
import { AppError } from "../utils/AppError.js";

export async function removeFile(accountId: string, fileId: string) {
  const result = await moveToTrash(accountId, fileId);

  if (result === 0) {
    throw new AppError("no file found", 404);
  }
}
