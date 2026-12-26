import z from "zod";

export const renameFileSchema = z.object({
  fileId: z.uuid(),
  name: z.string().trim().min(1).max(255),
});
