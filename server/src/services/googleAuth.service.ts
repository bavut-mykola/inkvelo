import { OAuth2Client } from "google-auth-library";
import { AppError } from "../utils/AppError.js";
import {
  findAccountByGoogleId,
  saveGoogleId,
} from "../repositories/account.repository.js";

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
export async function linkGoogleAccount(accountId: string, token: string) {
  const result = await verifyGoogleToken(token);

  await saveGoogleId(accountId, result.googleId);
}
