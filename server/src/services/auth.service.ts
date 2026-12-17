import bcrypt from "bcrypt";

import { AppError } from "../utils/AppError.js";

import {
  findAccountByEmail,
  createAccount,
} from "../repositories/account.repository.js";

export async function registerAccount(email: string, password: string) {
  // checking if account exists
  const existingAccount = await findAccountByEmail(email);

  if (existingAccount !== null) {
    throw new AppError("Email is already in use", 409);
  }

  const passwordHash = await bcrypt.hash(password, 12);

  // creating account
  const createdAccount = await createAccount(email, passwordHash);

  return createdAccount;
}
