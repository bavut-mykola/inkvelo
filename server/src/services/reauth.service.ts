import bcrypt from "bcrypt";

import { AppError } from "../utils/AppError.js";
import { verifyGoogleToken } from "./googleAuth.service.js";
import { findAccountCredentialsById } from "../repositories/account.repository.js";
import { generateToken, hashToken } from "../utils/token.js";
import {
  consumeReauthChallenge,
  createReauthChallenge,
} from "../repositories/changeEmail.repository.js";

export async function verifyUser(
  accountId: string,
  password: string | undefined,
  googleToken: string | undefined,
  sessionId: string,
  purpose: string,
) {
  // getting account
  const accountResult = await findAccountCredentialsById(accountId);

  if (accountResult === null) {
    throw new AppError("invalid data", 401);
  }

  // if there's password then compare it with password_hash
  if (password) {
    if (accountResult.password_hash) {
      const comparedPassword = await bcrypt.compare(
        password,
        accountResult.password_hash,
      );

      if (!comparedPassword) {
        throw new AppError("Incorrect password", 401);
      }

      return;
    }
  }

  // if there's google_id then compare it with google id extracted from the token
  if (googleToken) {
    if (accountResult.google_id) {
      const comparedGoogleToken = await verifyGoogleToken(googleToken);

      if (comparedGoogleToken.googleId !== accountResult.google_id) {
        throw new AppError("invalid data", 401);
      }

      if (!comparedGoogleToken.nonce) {
        throw new AppError(
          "Invalid or expired reauthentication challenge",
          401,
        );
      }

      const result = await consumeReauthChallenge(
        accountId,
        sessionId,
        hashToken(comparedGoogleToken.nonce),
        purpose,
      );

      if (!result) {
        throw new AppError(
          "Invalid or expired reauthentication challenge",
          401,
        );
      }

      return;
    }
  }

  throw new AppError("invalid data", 401);
}

export async function startReauthChallenge(
  accountId: string,
  sessionId: string,
  purpose: string,
) {
  const nonce = generateToken();
  const nonceHash = hashToken(nonce);

  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

  await createReauthChallenge(
    accountId,
    sessionId,
    nonceHash,
    purpose,
    expiresAt,
  );

  return nonce;
}
