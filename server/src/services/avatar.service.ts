import { v2 } from "../config/cloudinary.js";
import type { UploadApiResponse } from "cloudinary";
import { fileTypeFromBuffer } from "file-type";
import {
  getAvatarPublicId,
  updateAvatar,
} from "../repositories/accountSettings.repository.js";
import { AppError } from "../utils/AppError.js";

export async function uploadAvatar(accountId: string, buffer: Buffer) {
  const oldAvatarPublicId = await getAvatarPublicId(accountId);

  // checking the actual file format based on its content
  const fileTypeResult = await fileTypeFromBuffer(buffer);
  if (!fileTypeResult) {
    throw new AppError("Unable to determine the image format.", 400);
  }

  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  if (!allowedTypes.includes(fileTypeResult.mime)) {
    throw new AppError("Only JPEG, PNG, and WebP images are allowed.", 400);
  }

  // uploading image directly from server memory to Cloudinary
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

  // updating new avatar in database, then removing the old one from Cloudinary
  await updateAvatar(accountId, result.secure_url, result.public_id);

  if (oldAvatarPublicId) {
    try {
      await v2.uploader.destroy(oldAvatarPublicId);
    } catch (error) {
      console.log(error);
    }
  }

  return result.secure_url;
}
