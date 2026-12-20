import z from "zod";

const passwordSchema = z
  .string()
  .min(8)
  //limiting password length
  .refine((password) => {
    return Buffer.byteLength(password) <= 72;
  }, "Password must not exceed 72 bytes");

export const registerSchema = z.object({
  email: z.email(),
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: z.email(),
  password: passwordSchema,
});

export const forgotPasswordSchema = z.object({
  email: z.email(),
});

export const newPasswordSchema = z.object({
  token: z.string().min(1),
  password: passwordSchema,
});

export const googleTokenSchema = z.object({
  token: z.string().min(1),
});

export const userNameSchemas = z.object({
  name: z.string().trim().min(1).max(50).nullable(),
});
