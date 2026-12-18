import type { Request, Response } from "express";

import { registerAccount } from "../services/auth.service.js";

import { registerSchema } from "../schemas/auth.schema.js";

export async function register(req: Request, res: Response) {
  const result = registerSchema.safeParse(req.body);

  // checking if data is correct
  if (!result.success) {
    // simplifying validation errors into a simpler format for frontend
    const errors = result.error.issues.map((issue) => {
      return {
        field: issue.path[0],
        message: issue.message,
      };
    });
    return res.status(400).json(errors);
  }

  const { email, password } = result.data;

  // creating account
  const account = await registerAccount(email, password);

  return res.status(201).json(account);
}
