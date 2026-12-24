import z from "zod";

export const nameSchema = z.object({
  name: z.string().trim().min(1).max(50).nullable(),
});

export const emailSchema = z.object({
  email: z.email(),
});

export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters.")
  .refine(
    (password) => new TextEncoder().encode(password).length <= 72,
    "Password must not exceed 72 bytes.",
  );
