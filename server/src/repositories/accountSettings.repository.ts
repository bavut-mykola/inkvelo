import { pool } from "../config/db.js";
import { AppError } from "../utils/AppError.js";

export async function changeName(accountId: string, name: string | null) {
  // changing user name
  const result = await pool.query(
    `
        UPDATE accounts
        SET name = $1
        WHERE id = $2
    `,
    [name, accountId],
  );

  if (result.rowCount === 0) {
    throw new AppError("account not found", 404);
  }
}

export async function updateAvatar(
  accountId: string,
  avatarUrl: string,
  avatarPublicId: string,
) {
  await pool.query(
    `
      UPDATE accounts
      SET avatar_url = $1, avatar_public_id = $2
      WHERE id = $3
    `,
    [avatarUrl, avatarPublicId, accountId],
  );
}

export async function getAvatarPublicId(
  accountId: string,
): Promise<string | null> {
  const result = await pool.query(
    `
      SELECT avatar_public_id
      FROM accounts
      WHERE id = $1
    `,
    [accountId],
  );

  return result.rows[0]?.avatar_public_id ?? null;
}
