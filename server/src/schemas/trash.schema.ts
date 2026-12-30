import z from "zod";

export const fileIdSchema = z.object({
  fileId: z.string().uuid(),
});

export const folderIdSchema = z.object({
  folderId: z.string().uuid(),
});
