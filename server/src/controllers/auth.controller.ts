import type { Request, Response } from "express";

import { registerAccount } from "../services/auth.service.js";

import { registerSchema } from "../schemas/auth.schema.js";

export async function register(req: Request, res: Response) {
  const result = registerSchema.safeParse(req.body);

  // checking if data is correct
  if (!result.success) {
    return res.status(400).json(result.error.issues);
  }

  const { email, password } = result.data;

  // creating account
  const account = await registerAccount(email, password);

  return res.status(201).json(account);
}
