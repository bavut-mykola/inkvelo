import { verifyUser } from "./reauth.service.js";
import { deleteAccount } from "../repositories/account.repository.js";

export async function removeAccount(
  accountId: string,
  password: string | undefined,
  googleToken: string | undefined,
  sessionId: string,
) {
  await verifyUser(
    accountId,
    password,
    googleToken,
    sessionId,
    "delete_account",
  );

  await deleteAccount(accountId);
}
