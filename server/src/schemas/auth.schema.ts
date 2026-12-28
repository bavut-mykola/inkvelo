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

export const changeEmailSchema = z
  .object({
    newEmail: z.email(),
    password: z.string().min(1).optional(),
    googleToken: z.string().min(1).optional(),
  })
  .refine((data) => Boolean(data.password) !== Boolean(data.googleToken), {
    message: "Provide either password or Google token",
  });

export const deleteAccountSchema = z.object({
  password: z.string().min(1).optional(),
  GoogleToken: z.string().min(1).optional(),
});

export const reauthChallengeSchema = z.object({
  purpose: z.enum(["change_email", "delete_account"]),
});

export const unlinkGoogleSchema = z.object({
  password: passwordSchema,
});

export const linkGoogleSchema = z.object({
  token: z.string().min(1),
  password: passwordSchema,
});

const currentPasswordSchema = z
  .string()
  .min(1)
  .refine(
    (password) => Buffer.byteLength(password) <= 72,
    "Password must not exceed 72 bytes",
  );

export const changePasswordSchema = z.object({
  currentPassword: currentPasswordSchema,
  newPassword: passwordSchema,
});
