import z from "zod";

export const registerSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8)
    //limiting password length
    .refine((password) => {
      return Buffer.byteLength(password) <= 72;
    }, "Password must not exceed 72 bytes"),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(1)
    .refine((password) => {
      return Buffer.byteLength(password) <= 72;
    }, "Password must not exceed 72 bytes"),
});
