import z from "zod";

export const nameSchema = z.object({
  name: z.string().trim().min(1).max(50).nullable(),
});

export const emailSchema = z.object({
  email: z.email(),
});
