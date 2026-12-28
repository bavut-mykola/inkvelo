import { v2 } from "../config/cloudinary.js";
import type { UploadApiResponse } from "cloudinary";
import { updateAvatar } from "../repositories/accountSettings.repository.js";

export async function uploadAvatar(accountId: string, buffer: Buffer) {
  const result = await new Promise<UploadApiResponse>((resolve, reject) => {
    v2.uploader
      .upload_stream({ folder: "avatar" }, (error, result) => {
        if (error || !result) {
          reject(error ?? Error("Failed to upload avatar"));
          return;
        }
        resolve(result);
      })
      .end(buffer);
  });

  await updateAvatar(accountId, result.secure_url, result.public_id);

  return result.secure_url;
}
