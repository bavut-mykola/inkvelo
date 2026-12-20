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
