import z from "zod";

export const renameFileSchema = z.object({
  fileId: z.uuid(),
  name: z.string().trim().min(1).max(255),
});

export const createFolderSchema = z.object({
  name: z.string().trim().min(1, "Folder name is required"),
});

export const duplicateFileSchema = z.object({
  fileId: z.string().uuid(),
});

export const renameFolderScheme = z.object({
  folderId: z.uuid(),
  name: z.string().trim().min(1).max(255),
});

export const duplicateFolderSchema = z.object({
  folderId: z.string().uuid(),
});
