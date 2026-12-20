import bcrypt from "bcrypt";
import { DatabaseError } from "pg";

import { AppError } from "../utils/AppError.js";

import {
  findAccountByEmail,
  createAccount,
} from "../repositories/account.repository.js";
import { ps } from "zod/locales";

export async function registerAccount(email: string, password: string) {
  // checking if account exists
  const existingAccount = await findAccountByEmail(email);

  if (existingAccount !== null) {
    throw new AppError("Email is already in use", 409);
  }

  const passwordHash = await bcrypt.hash(password, 12);

  try {
    // creating account
    const createdAccount = await createAccount(email, passwordHash, null);

    return createdAccount;
  } catch (error) {
    // handling duplicate email registration error
    if (
      error instanceof DatabaseError &&
      error.code === "23505" &&
      error.constraint === "accounts_email_key"
    ) {
      throw new AppError("Email is already in use", 409);
    }

    throw error;
  }
}

export async function loginAccount(email: string, password: string) {
  const foundAccount = await findAccountByEmail(email);

  if (foundAccount === null || !foundAccount.password_hash) {
    throw new AppError("Invalid email or password", 401);
  }

  // comparing password with password_hash
  const checkedPassword = await bcrypt.compare(
    password,
    foundAccount.password_hash,
  );

  if (!checkedPassword) {
    throw new AppError("Invalid email or password", 401);
  }

  const account = {
    id: foundAccount.id,
    email: foundAccount.email,
    name: foundAccount.name,
    role: foundAccount.role,
  };

  return account;
}
