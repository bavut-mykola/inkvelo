import bcrypt from "bcrypt";
import { pool } from "../config/db.js";
import { verifyUser } from "./reauth.service.js";
import { getPasswordHash } from "../repositories/changePassword.repository.js";
import { changePassword as updatePassword } from "../repositories/passwordReset.repository.js";
import { clearAllSessions } from "../repositories/session.repository.js";
import { AppError } from "../utils/AppError.js";

export async function changePassword(
  accountId: string,
  currentPassword: string,
  newPassword: string,
  sessionId: string,
) {
  await verifyUser(
    accountId,
    currentPassword,
    undefined,
    sessionId,
    "change_password",
  );

  const passwordHash = await getPasswordHash(accountId);

  if (!passwordHash) {
    throw new AppError("No password", 400);
  }

  const isSamePassword = await bcrypt.compare(newPassword, passwordHash);

  if (isSamePassword) {
    throw new AppError(
      "New password must be different from the current password",
      400,
    );
  }

  const newPasswordHash = await bcrypt.hash(newPassword, 12);

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await updatePassword(accountId, newPasswordHash, client);
    await clearAllSessions(accountId, client);

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
