import { OAuth2Client } from "google-auth-library";
import { DatabaseError } from "pg";
import { AppError } from "../utils/AppError.js";
import {
  createAccount,
  findAccountByEmail,
  findAccountByGoogleId,
  removeGoogleId,
  saveGoogleId,
} from "../repositories/account.repository.js";
import { verifyUser } from "./reauth.service.js";

const client = new OAuth2Client();

export async function verifyGoogleToken(token: string) {
  const clientId = process.env.GOOGLE_CLIENT_ID;

  if (!clientId) {
    throw new AppError("GOOGLE_CLIENT_ID is missing", 500);
  }

  try {
    // accepting only tokens that are for inkvelo
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: clientId,
    });

    const tRes = ticket.getPayload();

    if (!tRes) {
      throw new AppError("Google sign-in failed", 401);
    }

    if (!tRes.sub || !tRes.email || !tRes.email_verified) {
      throw new AppError("Invalid ticket data", 401);
    }

    return {
      googleId: tRes.sub,
      email: tRes.email,
      nonce: tRes.nonce,
    };
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    } else {
      throw new AppError("Google sign-in failed", 401);
    }
  }
}

export async function loginWithGoogle(token: string) {
  const googleUser = await verifyGoogleToken(token);

  // finding linked account by google_id
  const account = await findAccountByGoogleId(googleUser.googleId);

  if (account === null) {
    throw new AppError("user was not found", 401);
  }

  return account;
}

// linking google to account
export async function linkGoogleAccount(
  accountId: string,
  token: string,
  password: string,
  sessionId: string,
) {
  await verifyUser(accountId, password, undefined, sessionId, "link_account");

  const result = await verifyGoogleToken(token);

  try {
    await saveGoogleId(accountId, result.googleId);
  } catch (error) {
    if (
      error instanceof DatabaseError &&
      error.code === "23505" &&
      error.constraint === "accounts_google_id_key"
    ) {
      throw new AppError(
        "This Google account is already linked to another account.",
        409,
      );
    }

    throw error;
  }
}

export async function registerWithGoogle(token: string) {
  const googleUser = await verifyGoogleToken(token);

  // finding linked account by google_id
  const account = await findAccountByGoogleId(googleUser.googleId);

  const userEmail = await findAccountByEmail(googleUser.email);

  if (account !== null || userEmail) {
    throw new AppError("account with this email already exists", 409);
  }

  try {
    // creating account
    const createdAccount = await createAccount(
      googleUser.email,
      null,
      googleUser.googleId,
    );

    return createdAccount;
  } catch (error) {
    // handling duplicate email or google_id registration error
    if (
      error instanceof DatabaseError &&
      error.code === "23505" &&
      (error.constraint === "accounts_email_key" ||
        error.constraint === "accounts_google_id_key")
    ) {
      throw new AppError("Email or google_id are already in use", 409);
    }

    throw error;
  }
}

export async function unlinkGoogleAccount(
  accountId: string,
  password: string,
  sessionId: string,
) {
  await verifyUser(accountId, password, undefined, sessionId, "unlink_google");

  await removeGoogleId(accountId);
}
