import z from "zod";

export const authSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8)
    .refine((password) => {
      return new TextEncoder().encode(password).length <= 72;
    }, "Password must not exceed 72 bytes"),
});
